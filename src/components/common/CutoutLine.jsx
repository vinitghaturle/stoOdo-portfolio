function buildShadow(color) {
  return [1, 2, 3, 4, 5, 6, 7].map((n) => `${n}px ${n}px 0 ${color}`).join(',');
}

export default function CutoutLine({ words, fontSize, shadowColor = '#17150F' }) {
  const textShadow = buildShadow(shadowColor);

  return (
    <span
      aria-hidden="true"
      style={{
        fontFamily: "'Bowlby One', Impact, sans-serif",
        fontSize,
        lineHeight: 0.98,
        letterSpacing: '0.01em',
      }}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx}>
          {wIdx > 0 ? ' ' : ''}
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {word.map((letter, lIdx) => (
              <span
                key={lIdx}
                style={{
                  display: 'inline-block',
                  color: letter.color,
                  textShadow,
                  transform: `rotate(${letter.r}deg) translateY(${letter.y}px)`,
                  margin: `0 ${letter.m}px`,
                }}
              >
                {letter.c}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
