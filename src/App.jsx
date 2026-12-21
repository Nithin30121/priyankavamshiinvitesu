import { useEffect, useState } from 'react'
import CloudSky from './components/CloudSky.jsx'
import Invitation, { invitationPictures } from './components/Invitation.jsx'

// Each part of the invitation's pictures is waited for at most this long, should one of them never
// arrive on a weak connection: the next part comes anyway, and after the first a cloud can be
// tapped even if not all of it is in (its pictures fill in as they come).
const PART_AT_LATEST = 20000
const wait = (ms) => new Promise((done) => setTimeout(done, ms))

/** One picture, downloaded and decoded (or given up on, should it fail). */
function bring(src) {
  const img = new Image()
  img.src = src
  if (img.decode) return img.decode().catch(() => {})
  return new Promise((done) => {
    img.onload = done
    img.onerror = done
  })
}

export default function App() {
  // 'sky' → (tap a cloud, fly through it) → 'arriving' → 'invitation'
  const [scene, setScene] = useState('sky')
  const [skyShown, setSkyShown] = useState(false)
  const [firstPageIn, setFirstPageIn] = useState(false)

  // The invitation's pictures, downloaded and decoded part by part, in the order they are needed,
  // once the sky is showing: so they never hold the sky back (on a slow connection it came only
  // after nearly all 230 of them), and all the first page shows as it arrives is in before the
  // flight ends, so it appears whole at once.
  useEffect(() => {
    if (!skyShown) return undefined
    let gone = false
    ;(async () => {
      for (const [i, part] of invitationPictures.entries()) {
        await Promise.race([Promise.all(part.map(bring)), wait(PART_AT_LATEST)])
        if (gone) return
        if (i === 0) setFirstPageIn(true)
      }
    })()
    return () => {
      gone = true
    }
  }, [skyShown])

  return (
    <main className="stage" data-scene={scene}>
      {/* the card, the whole screen on phones and computers alike */}
      <div className="card">
        {/* The scenes are separate. At the peak of the mist the sky hands over to the
            invitation (which starts under the very same mist) and stops rendering. */}
        {scene === 'sky' && (
          <CloudSky
            onShown={() => setSkyShown(true)}
            invitationReady={firstPageIn}
            onArrive={() => setScene('arriving')}
          />
        )}
        {scene !== 'sky' && <Invitation onSettled={() => setScene('invitation')} />}
      </div>
    </main>
  )
}
