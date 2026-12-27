import { useState } from 'react';

export default function YouTubePreview({
  videoId,
  title,
  start = 0,
  aspectRatio = '16 / 9',
}) {
  const [playing, setPlaying] = useState(false);
  const thumbUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&start=${start}`;

  if (playing) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio,
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#0f172a',
        }}
      >
        <iframe
          src={embedSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        padding: 0,
        border: 0,
        borderRadius: '8px',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#0f172a',
        display: 'block',
      }}
    >
      <img
        src={thumbUrl}
        alt={title}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          background: 'rgba(0, 0, 0, 0.28)',
          color: '#fdf9d2',
          fontSize: '2rem',
        }}
      >
        ▶
      </span>
    </button>
  );
}