export default function GrainOverlay() {
  return (
    <svg style={{"position":"absolute","left":"0","top":"0","width":"100%","height":"100%","pointerEvents":"none","mixBlendMode":"multiply","opacity":".09"}} aria-hidden="true"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"></feTurbulence><feColorMatrix type="saturate" values="0"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#grain)"></rect></svg>
  );
}
