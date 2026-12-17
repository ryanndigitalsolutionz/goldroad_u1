import { useMemo, useState } from 'react'
import { LuSearch } from 'react-icons/lu'

import LottieAnimation from '../components/shared/LottieAnimation'

const animationModules = import.meta.glob('../animations/*.json', {
  eager: true,
  import: 'default',
})

export default function AnimationDemo() {
  const [search, setSearch] = useState('')

  const animations = useMemo(() => {
    return Object.entries(animationModules)
      .map(([path, animationData]) => {
        const filename = path.split('/').pop()

        return {
          filename,
          name: filename.replace(/\.json$/i, ''),
          animationData,
        }
      })
      .filter(animation =>
        animation.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [search])

  return (
    <main className="animation-gallery">
      <header className="animation-gallery-header">
        <span>GOLDROAD U1 · DEVELOPMENT</span>

        <h1>Animation Library</h1>

        <p>Browse and preview the Lottie animations in this project.</p>

        <div className="animation-gallery-search">
          <LuSearch size={19} />

          <input
            type="search"
            placeholder="Find an animation..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <span>{animations.length} animations</span>
        </div>
      </header>

      <section className="animation-gallery-grid">
        {animations.map(animation => (
          <article
            className="animation-gallery-card"
            key={animation.filename}
          >
            <div className="animation-preview">
              <LottieAnimation
                animationData={animation.animationData}
                autoplay
                loop
              />
            </div>

            <div className="animation-card-details">
              <h2>{animation.name}</h2>
              <span>{animation.filename}</span>
            </div>
          </article>
        ))}
      </section>

      {!animations.length && (
        <p className="animation-gallery-empty">
          {search
            ? 'No matching animations found.'
            : 'No JSON animations found in gold/animations.'}
        </p>
      )}

      <style>{`
        .animation-gallery {
          min-height: 100vh;
          padding: 70px clamp(20px, 5vw, 80px);
          background: var(--background);
          color: var(--foreground);
        }

        .animation-gallery-header {
          max-width: 850px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .animation-gallery-header > span {
          color: var(--gold);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .animation-gallery-header h1 {
          margin: 18px 0;
          font-size: clamp(36px, 6vw, 58px);
        }

        .animation-gallery-header p {
          color: var(--muted-foreground);
        }

        .animation-gallery-search {
          display: flex;
          max-width: 520px;
          min-height: 52px;
          align-items: center;
          gap: 12px;
          margin: 35px auto 0;
          padding: 0 16px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
          color: var(--muted-foreground);
        }

        .animation-gallery-search input {
          flex: 1;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: var(--foreground);
          font: inherit;
        }

        .animation-gallery-search span {
          flex-shrink: 0;
          font-size: 11px;
        }

        .animation-gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 22px;
        }

        .animation-gallery-card {
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
        }

        .animation-preview {
          display: grid;
          min-height: 240px;
          place-items: center;
          padding: 18px;
          background: var(--background);
        }

        .animation-preview > div {
          width: 100%;
          height: 240px;
        }

        .animation-card-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 17px;
        }

        .animation-card-details h2 {
          margin: 0;
          font-size: 14px;
        }

        .animation-card-details span {
          color: var(--muted-foreground);
          font-size: 11px;
        }

        .animation-gallery-empty {
          padding: 70px 20px;
          color: var(--muted-foreground);
          text-align: center;
        }

        @media (max-width: 600px) {
          .animation-gallery {
            padding: 55px 18px;
          }

          .animation-gallery-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  )
}
