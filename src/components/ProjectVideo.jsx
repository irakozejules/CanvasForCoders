import { useState } from 'react'

/**
 * Click-to-play YouTube film. Nothing loads from YouTube until the visitor
 * presses play (privacy-enhanced embed); a plain link is always offered too.
 */
export default function ProjectVideo({ video, poster }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="video" id="project-video">
      <div className="video__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
        ) : (
          <button type="button" className="video__play" onClick={() => setPlaying(true)}>
            {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
            <span className="video__badge">
              <span className="video__icon" aria-hidden="true" />
              Play the summary
            </span>
            <span className="visually-hidden">: {video.title}</span>
          </button>
        )}
      </div>
      <figcaption className="video__caption">
        <span>{video.title}</span>
        <a href={video.url} target="_blank" rel="noreferrer">
          Watch on YouTube ↗<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  )
}
