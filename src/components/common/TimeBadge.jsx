import './TimeBadge.css';

export default function TimeBadge({
  time,
  label,
  icon = 'sun',
  rotate = '0deg',
  background = '#F9F5E8',
}) {
  return (
    <div
      className="time-badge"
      style={{
        transform: `rotate(${rotate})`,
        background,
      }}
    >
      {icon === 'sun' ? (
        <svg
          viewBox="0 0 7 7"
          shapeRendering="crispEdges"
          className="time-badge__icon"
          aria-hidden="true"
        >
          <path
            d="M3 0h1v1h-1zM1 1h1v1h-1zM3 1h1v1h-1zM5 1h1v1h-1zM2 2h3v1h-3zM0 3h7v1h-7zM2 4h3v1h-3zM1 5h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM3 6h1v1h-1z"
            fill="#FFB300"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 7 7"
          shapeRendering="crispEdges"
          className="time-badge__icon"
          aria-hidden="true"
        >
          <path
            d="M2 0h3v1h-3zM1 1h2v1h-2zM0 2h2v1h-2zM0 3h2v1h-2zM0 4h2v1h-2zM1 5h2v1h-2zM2 6h3v1h-3z"
            fill="#FFD23F"
          />
        </svg>
      )}
      <span>{time}</span>
      <span className="time-badge__label">{label}</span>
    </div>
  );
}
