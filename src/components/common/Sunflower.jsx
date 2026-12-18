import sunflowerVariants from './sunflowerData.json';

const SEEDS = [
  [-3.9, 3.6, '#2D1708'],
  [0.7, -7.5, '#2D1708'],
  [5.6, 7.3, '#9A6A2A'],
  [-10.4, -1.8, '#2D1708'],
  [10.0, -6.4, '#2D1708'],
  [-3.4, 12.5, '#9A6A2A'],
  [-6.5, -12.4, '#2D1708'],
  [14.1, 5.1, '#2D1708'],
  [-14.7, 6.1, '#9A6A2A'],
  [7.1, -15.2, '#2D1708'],
  [5.3, 16.8, '#2D1708'],
  [-15.9, -9.2, '#9A6A2A'],
  [18.7, -4.1, '#2D1708'],
  [-11.4, 16.2, '#2D1708'],
  [-2.7, -20.4, '#9A6A2A'],
  [16.2, 13.6, '#2D1708'],
  [-21.8, 1.0, '#2D1708'],
  [15.9, -15.9, '#9A6A2A'],
  [-1.0, 23.1, '#2D1708'],
  [-15.2, -18.2, '#2D1708'],
  [24.1, 3.2, '#9A6A2A'],
  [-20.4, 14.3, '#2D1708'],
  [5.5, -24.8, '#2D1708'],
  [13.0, 22.5, '#9A6A2A'],
  [-25.3, -8.0, '#2D1708'],
  [24.5, -11.4, '#2D1708'],
  [-10.5, 25.4, '#9A6A2A'],
  [-9.6, -26.4, '#2D1708'],
  [25.3, 13.2, '#2D1708'],
];

export default function Sunflower({ variant = 0, size = 150 }) {
  const petals = sunflowerVariants[variant] || sunflowerVariants[0];

  return (
    <svg
      viewBox="-100 -100 200 200"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      {petals.map(([angle, d, fill], idx) => (
        <path
          key={idx}
          transform={`rotate(${angle})`}
          d={d}
          fill={fill}
          stroke="#17150F"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
      ))}
      <circle r="34" fill="#5B3410" stroke="#17150F" strokeWidth="3.4" />
      {SEEDS.map(([cx, cy, fill], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.1" fill={fill} />
      ))}
    </svg>
  );
}
