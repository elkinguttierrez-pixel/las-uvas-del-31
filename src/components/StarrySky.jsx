import { memo } from 'react';

const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 37) % 96) + 2}%`,
  top: `${((i * 53) % 92) + 3}%`,
  size: i % 3 === 0 ? 3 : 2,
  delay: `${(i % 7) * 0.6}s`
}));

function StarrySky() {
  return (
    <div className="sky-bg" aria-hidden="true">
      <div className="sky-glow sky-glow--gold" />
      <div className="sky-glow sky-glow--violet" />
      {STARS.map((s) => (
        <span
          key={s.id}
          className="sky-star"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay
          }}
        />
      ))}
    </div>
  );
}

export default memo(StarrySky);
