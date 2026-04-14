import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

const phrases = [
  'Build modern apps with Electron and React!',
  'Create high-quality desktop apps fast.'
]

function App() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-4"
        onClick={() => setDark((d) => !d)}
      >
        {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>

      <div className="text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight">Act</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          {phrases[phraseIndex]}
        </p>
        <Button
          data-testid="change-phrase"
          onClick={() => setPhraseIndex((i) => (i + 1) % phrases.length)}
          variant="outline"
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export default App
