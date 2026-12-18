export default function PixelVinit({ width = 70, height = 110, waving = false }) {
  return (
    <svg
      viewBox="0 0 14 22"
      shapeRendering="crispEdges"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        overflow: waving ? 'visible' : undefined,
      }}
      role="img"
      aria-label="Pixel-art Vinit"
    >
      <path
        d="M4 0h6v1h-6zM3 1h1v1h-1zM10 1h1v1h-1zM2 2h2v1h-2zM10 2h2v1h-2zM2 3h2v1h-2zM10 3h2v1h-2zM2 4h2v1h-2zM10 4h2v1h-2zM2 5h2v1h-2zM10 5h2v1h-2z"
        fill="#FFB300"
      />
      <path d="M4 1h6v1h-6zM4 2h6v1h-6zM4 3h6v1h-6z" fill="#17150F" />
      <path
        d="M4 4h6v1h-6zM4 5h1v1h-1zM6 5h2v1h-2zM9 5h1v1h-1zM3 6h8v1h-8zM3 7h1v1h-1zM10 7h1v1h-1zM4 8h6v1h-6zM5 9h4v1h-4zM1 15h2v1h-2z"
        fill="#C98A55"
      />
      <path d="M5 5h1v1h-1zM8 5h1v1h-1z" fill="#17150F" />
      <path d="M4 7h6v1h-6z" fill="#17150F" />
      <path
        d="M2 10h3v1h-3zM9 10h1v5h-1zM1 11h4v1h-4zM1 12h4v1h-4zM1 13h4v1h-4zM1 14h4v1h-4zM4 15h6v1h-6z"
        fill="#4A6CC8"
      />
      <g
        className={waving ? 'pixel-vinit-wave-arm' : undefined}
        style={{ transformOrigin: '10.5px 10.5px' }}
      >
        <path d="M10 10h2v1h-2zM10 11h3v4h-3z" fill="#4A6CC8" />
        <path d="M11 15h2v1h-2z" fill="#C98A55" />
      </g>
      <path
        d="M5 10h4v1h-4zM5 11h4v1h-4zM5 12h4v1h-4zM5 13h4v1h-4zM5 14h4v1h-4zM3 21h8v1h-8z"
        fill="#F9F5E8"
      />
      <path d="M4 16h6v1h-6zM4 17h6v1h-6zM4 18h6v1h-6zM4 19h6v1h-6z" fill="#20233F" />
      <path d="M3 20h8v1h-8z" fill="#2B3DB0" />
    </svg>
  );
}
