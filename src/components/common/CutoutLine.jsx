function buildShadow(color) {
  return [1, 2, 3, 4, 5, 6, 7].map((n) => `${n}px ${n}px 0 ${color}`).join(',');
}

export default function CutoutLine({
  words,
  fontSize,
  className = '',
  shadowColor = '#17150F',
}) {
  const textShadow = buildShadow(shadowColor);
  const style = {
    fontFamily: "'Bowlby One', Impact, sans-serif",
    lineHeight: 0.98,
    letterSpacing: '0.01em',
  };
  if (fontSize) {
    style.fontSize = fontSize;
  }

  return (
    <span aria-hidden="true" className={className} style={style}>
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
