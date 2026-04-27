import { useMemo, useState } from 'react'

type Tile = { id: string; label: string; hint: string }

const DEFAULT_TILES: Tile[] = [
  { id: '1', label: 'Projects', hint: 'PJ' },
  { id: '2', label: 'Code', hint: 'CD' },
  { id: '3', label: 'Bugs', hint: 'BG' },
  { id: '4', label: 'Blueprints', hint: 'BP' },
  { id: '5', label: 'Translations', hint: 'TR' },
  { id: '6', label: 'Answers', hint: 'AN' },
]

function App() {
  const [query, setQuery] = useState('')

  const tiles = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return DEFAULT_TILES
    return DEFAULT_TILES.filter(
      (t) =>
        t.label.toLowerCase().includes(q) || t.hint.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="lp">
      <header className="lp__header">
        <h1 className="lp__title">Launchpad</h1>
        <label className="lp__search-wrap">
          <span className="lp__visually-hidden">Filter apps</span>
          <input
            className="lp__search"
            type="search"
            placeholder="Filter"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
      </header>

      <main className="lp__main" aria-label="App grid">
        {tiles.length === 0 ? (
          <p className="lp__empty">No matches.</p>
        ) : (
          <ul className="lp__grid">
            {tiles.map((t) => (
              <li key={t.id}>
                <a className="lp__tile" href="#" onClick={(e) => e.preventDefault()}>
                  <span className="lp__glyph" aria-hidden>
                    {t.hint}
                  </span>
                  <span className="lp__label">{t.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App
