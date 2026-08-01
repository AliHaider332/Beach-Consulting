import React from 'react';

const SectionDivider = () => {
  return (
    <div
      className="w-full"
      style={{
        height: '2vw',
        minHeight: '20px',
        position: 'relative',
        zIndex: 4,
        overflow: 'hidden',
      }}
    >
      <svg
        className="block w-full"
        style={{ height: '100%' }}
        viewBox="0 0 1 0.1" // Changed viewBox to zoom in on the zigzag
        preserveAspectRatio="none"
      >
        <path
          d="M-0.025,0.1 L0,0 L0.025,0.1 L0.05,0 L0.075,0.1 L0.1,0 L0.125,0.1 L0.15,0 L0.175,0.1 L0.2,0 L0.225,0.1 L0.25,0 L0.275,0.1 L0.3,0 L0.325,0.1 L0.35,0 L0.375,0.1 L0.4,0 L0.425,0.1 L0.45,0 L0.475,0.1 L0.5,0 L0.525,0.1 L0.55,0 L0.575,0.1 L0.6,0 L0.625,0.1 L0.65,0 L0.675,0.1 L0.7,0 L0.725,0.1 L0.75,0 L0.775,0.1 L0.8,0 L0.825,0.1 L0.85,0 L0.875,0.1 L0.9,0 L0.925,0.1 L0.95,0 L0.975,0.1 L1,0 L1.025,0.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          vectorEffect="non-scaling-stroke"
          className="text-secondary"
        />
      </svg>
    </div>
  );
};

export default SectionDivider;
