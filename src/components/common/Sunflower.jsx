export default function Sunflower({ size = 150 }) {
  return (
    <img
      src="https://assets-stoodo.campuszoneghrce.workers.dev/sunflower.svg"
      alt=""
      aria-hidden="true"
      className="sunflower-spin"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        display: 'block',
        userSelect: 'none',
      }}
    />
  );
}
