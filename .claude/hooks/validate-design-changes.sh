#!/usr/bin/env bash
# PostToolUse hook: validates batch_design operations against ds-rules.json
# Outputs warnings to stderr (visible to Claude). Always exits 0 to never block.

trap 'exit 0' ERR

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
RULES_FILE="$PROJECT_DIR/ds-rules.json"
WARNINGS_LOG="$PROJECT_DIR/validation-warnings.jsonl"

# Read stdin (hook payload JSON)
INPUT=$(cat)

# Only process batch_design calls
TOOL_NAME=$(printf '%s' "$INPUT" | jq -r '.tool_name // empty' 2>/dev/null) || exit 0
if [[ "$TOOL_NAME" != "mcp__pencil__batch_design" ]]; then
  exit 0
fi

# Skip if tool errored
TOOL_ERROR=$(printf '%s' "$INPUT" | jq -r '.tool_response.is_error // false' 2>/dev/null) || true
if [[ "$TOOL_ERROR" == "true" ]]; then
  exit 0
fi

# Extract operations string
OPERATIONS=$(printf '%s' "$INPUT" | jq -r '.tool_input.operations // empty' 2>/dev/null) || exit 0
if [[ -z "$OPERATIONS" ]]; then
  exit 0
fi

# Load rules (warn if missing)
if [[ ! -f "$RULES_FILE" ]]; then
  echo "[DS-RULES] AVISO: $RULES_FILE nao encontrado, pulando validacao" >&2
  exit 0
fi

# Helper: check if value is in allowed list
is_allowed() {
  local val="$1"
  local list="$2"
  echo "$list" | grep -qw "$val" 2>/dev/null
}

# Load allowed values from ds-rules.json
ALLOWED_FONT_SIZES=$(jq -r '.typography.allowedFontSizes[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true
ALLOWED_FONT_WEIGHTS=$(jq -r '.typography.allowedFontWeights[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true
ALLOWED_FONT_FAMILIES=$(jq -r '.typography.allowedFontFamilies[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true
ALLOWED_SPACING=$(jq -r '.spacing.allowedValues[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true
ALLOWED_RADII=$(jq -r '.cornerRadius.allowed[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true
ALLOWED_ICON_SIZES=$(jq -r '.iconography.allowedSizes[]' "$RULES_FILE" 2>/dev/null | tr '\n' ' ') || true

WARNINGS=()
VIOLATIONS_JSON="[]"

# --- CHECK 1: Hardcoded hex fills ---
HEX_MATCHES=$(echo "$OPERATIONS" | grep -oE '(fill|color)\s*:\s*"#[0-9a-fA-F]{3,8}"' 2>/dev/null || true)
HEX_MATCHES2=$(echo "$OPERATIONS" | grep -oE '"(fill|color)"\s*:\s*"#[0-9a-fA-F]{3,8}"' 2>/dev/null || true)
HEX_MATCHES=$(printf '%s\n%s' "$HEX_MATCHES" "$HEX_MATCHES2" | sort -u | grep -v '^$') || true
if [[ -n "$HEX_MATCHES" ]]; then
  while IFS= read -r match; do
    [[ -z "$match" ]] && continue
    WARNINGS+=("$match — use token como \$--background, \$--foreground, etc.")
    VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "hardcodedHex" --arg v "$match" --arg m "use token \$--" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
  done <<< "$HEX_MATCHES"
fi

# --- CHECK 2: Font sizes ---
FONT_SIZES=$(echo "$OPERATIONS" | grep -oE '(fontSize|"fontSize")\s*:\s*[0-9]+' 2>/dev/null | grep -oE '[0-9]+' || true)
if [[ -n "$FONT_SIZES" ]]; then
  while IFS= read -r size; do
    [[ -z "$size" ]] && continue
    if ! is_allowed "$size" "$ALLOWED_FONT_SIZES"; then
      WARNINGS+=("fontSize:$size nao esta na escala permitida {$ALLOWED_FONT_SIZES}")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "fontSize" --arg v "$size" --arg m "fora da escala" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$FONT_SIZES"
fi

# --- CHECK 3: Font families ---
FONT_FAMILIES=$(echo "$OPERATIONS" | grep -oE '(fontFamily|"fontFamily")\s*:\s*"[^"]*"' 2>/dev/null | grep -oE '"[^"]*"$' | tr -d '"' || true)
if [[ -n "$FONT_FAMILIES" ]]; then
  while IFS= read -r family; do
    [[ -z "$family" ]] && continue
    if ! is_allowed "$family" "$ALLOWED_FONT_FAMILIES"; then
      WARNINGS+=("fontFamily:\"$family\" — deve ser Inter")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "fontFamily" --arg v "$family" --arg m "deve ser Inter" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$FONT_FAMILIES"
fi

# --- CHECK 4: Font weights ---
FONT_WEIGHTS=$(echo "$OPERATIONS" | grep -oE '(fontWeight|"fontWeight")\s*:\s*"[^"]*"' 2>/dev/null | grep -oE '"[^"]*"$' | tr -d '"' || true)
if [[ -n "$FONT_WEIGHTS" ]]; then
  while IFS= read -r weight; do
    [[ -z "$weight" ]] && continue
    if ! is_allowed "$weight" "$ALLOWED_FONT_WEIGHTS"; then
      WARNINGS+=("fontWeight:\"$weight\" nao esta nos valores permitidos {$ALLOWED_FONT_WEIGHTS}")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "fontWeight" --arg v "$weight" --arg m "fora dos valores permitidos" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$FONT_WEIGHTS"
fi

# --- CHECK 5: Corner radius ---
RADII=$(echo "$OPERATIONS" | grep -oE '(cornerRadius|"cornerRadius")\s*:\s*[0-9]+' 2>/dev/null | grep -oE '[0-9]+' || true)
if [[ -n "$RADII" ]]; then
  while IFS= read -r radius; do
    [[ -z "$radius" ]] && continue
    if ! is_allowed "$radius" "$ALLOWED_RADII"; then
      WARNINGS+=("cornerRadius:$radius nao esta na escala permitida {$ALLOWED_RADII}")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "cornerRadius" --arg v "$radius" --arg m "fora da escala" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$RADII"
fi

# --- CHECK 6: Gap values ---
GAPS=$(echo "$OPERATIONS" | grep -oE '(gap|"gap")\s*:\s*[0-9]+' 2>/dev/null | grep -oE '[0-9]+' || true)
if [[ -n "$GAPS" ]]; then
  while IFS= read -r gap; do
    [[ -z "$gap" ]] && continue
    if ! is_allowed "$gap" "$ALLOWED_SPACING"; then
      WARNINGS+=("gap:$gap nao esta no grid de spacing {$ALLOWED_SPACING}")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "gap" --arg v "$gap" --arg m "fora do grid" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$GAPS"
fi

# --- CHECK 7: Padding scalar values ---
PADDINGS=$(echo "$OPERATIONS" | grep -oE '(padding|"padding")\s*:\s*[0-9]+' 2>/dev/null | grep -oE '[0-9]+' || true)
if [[ -n "$PADDINGS" ]]; then
  while IFS= read -r pad; do
    [[ -z "$pad" ]] && continue
    if ! is_allowed "$pad" "$ALLOWED_SPACING"; then
      WARNINGS+=("padding:$pad nao esta no grid de spacing {$ALLOWED_SPACING}")
      VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "padding" --arg v "$pad" --arg m "fora do grid" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
    fi
  done <<< "$PADDINGS"
fi

# --- CHECK 8: Padding array values ---
PADDING_ARRAYS=$(echo "$OPERATIONS" | grep -oE '(padding|"padding")\s*:\s*\[[0-9, ]+\]' 2>/dev/null | grep -oE '\[[0-9, ]+\]' || true)
if [[ -n "$PADDING_ARRAYS" ]]; then
  while IFS= read -r arr; do
    [[ -z "$arr" ]] && continue
    VALS=$(echo "$arr" | tr -d '[]' | tr ',' '\n' | tr -d ' ')
    while IFS= read -r val; do
      [[ -z "$val" ]] && continue
      if ! is_allowed "$val" "$ALLOWED_SPACING"; then
        WARNINGS+=("padding valor $val (em $arr) nao esta no grid de spacing")
        VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "padding" --arg v "$val" --arg m "fora do grid (array $arr)" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
      fi
    done <<< "$VALS"
  done <<< "$PADDING_ARRAYS"
fi

# --- CHECK 9: Shadcn token usage ---
SHADCN_TOKENS=$(echo "$OPERATIONS" | grep -oE '\$v:[a-zA-Z0-9_-]+' 2>/dev/null || true)
if [[ -n "$SHADCN_TOKENS" ]]; then
  while IFS= read -r token; do
    [[ -z "$token" ]] && continue
    WARNINGS+=("token shadcn \"$token\" — use \$-- ao inves de \$v:")
    VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "shadcnToken" --arg v "$token" --arg m "use \$-- ao inves de \$v:" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
  done <<< "$SHADCN_TOKENS"
fi

# --- CHECK 10: Icon sizes ---
ICON_LINES=$(echo "$OPERATIONS" | grep -E 'iconFont' 2>/dev/null || true)
if [[ -n "$ICON_LINES" ]]; then
  ICON_WIDTHS=$(echo "$OPERATIONS" | grep -B2 -A2 'iconFont' 2>/dev/null | grep -oE 'width\s*:\s*[0-9]+' 2>/dev/null | grep -oE '[0-9]+' || true)
  if [[ -n "$ICON_WIDTHS" ]]; then
    while IFS= read -r w; do
      [[ -z "$w" ]] && continue
      if ! is_allowed "$w" "$ALLOWED_ICON_SIZES"; then
        WARNINGS+=("icon width:$w nao esta nos tamanhos permitidos {$ALLOWED_ICON_SIZES}")
        VIOLATIONS_JSON=$(echo "$VIOLATIONS_JSON" | jq --arg r "iconSize" --arg v "$w" --arg m "fora dos tamanhos permitidos" '. + [{"rule":$r,"value":$v,"message":$m}]') || true
      fi
    done <<< "$ICON_WIDTHS"
  fi
fi

# --- Output warnings ---
WARN_COUNT=${#WARNINGS[@]}

if [[ "$WARN_COUNT" -gt 0 ]]; then
  echo "" >&2
  echo "[DS-RULES] ⚠ Validacao encontrou $WARN_COUNT violacao(oes):" >&2
  for w in "${WARNINGS[@]}"; do
    echo "[DS-RULES]   • $w" >&2
  done
  echo "" >&2

  # Log to validation-warnings.jsonl
  SESSION_ID=$(date +"%Y-%m-%d-%H")
  ENTRY=$(jq -nc \
    --arg ts "$(date -u +"%Y-%m-%dT%H:%M:%SZ")" \
    --arg session "$SESSION_ID" \
    --argjson violations "$VIOLATIONS_JSON" \
    '{timestamp: $ts, session_id: $session, violations: $violations}'
  ) || true

  if [[ -n "$ENTRY" ]]; then
    echo "$ENTRY" >> "$WARNINGS_LOG"
    if [ $? -ne 0 ]; then
      echo "[DS-RULES] AVISO: Falha ao escrever em $WARNINGS_LOG" >&2
    fi
  fi
fi

exit 0
