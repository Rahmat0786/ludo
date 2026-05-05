import React from 'react';

interface SafeSquareMarkerProps {
  size?: number;
}

const SafeSquareMarker: React.FC<SafeSquareMarkerProps> = ({ size = 16 }) => (
  <span
    style={{
      fontSize: size,
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.6,
    }}
    aria-hidden="true"
  >
    ⭐
  </span>
);

export default SafeSquareMarker;
