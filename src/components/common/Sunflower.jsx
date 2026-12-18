import sunflowerSvg from '../../../sunflower.svg';

export default function Sunflower({ size = 150 }) {
  return (
    <img
      src={sunflowerSvg}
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
