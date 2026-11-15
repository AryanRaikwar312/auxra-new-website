import React, { useEffect, useState } from 'react';

interface HeroCurvesProps {
  primaryPathRef: React.RefObject<SVGPathElement>;
  secondaryPathRef: React.RefObject<SVGPathElement>;
  markerRef: React.RefObject<SVGCircleElement>;
  haloRef: React.RefObject<SVGCircleElement>;
  containerRef: React.RefObject<SVGSVGElement>;
}

export const HeroCurves: React.FC<HeroCurvesProps> = ({
  primaryPathRef,
  secondaryPathRef,
  markerRef,
  haloRef,
  containerRef
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-visible">
      <svg
        ref={containerRef}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        {/* Hairpin loop connecting curve at lower-left */}
        <path
          d={
            isMobile
              ? "M 200 580 C 120 590 80 605 100 610 C 120 615 200 610 350 605"
              : "M 280 660 C 200 680 150 705 170 715 C 190 720 280 715 450 705"
          }
          fill="none"
          stroke="#4a54ea"
          strokeWidth="1.1"
          strokeOpacity="0.4"
          vectorEffect="non-scaling-stroke"
        />

        {/* Path B — Secondary Light Blue Curve */}
        <path
          ref={secondaryPathRef}
          d={
            isMobile
              ? "M 100 610 C 250 580 500 535 780 495"
              : "M 170 715 C 240 670 420 575 640 475"
          }
          fill="none"
          stroke="#4a54ea"
          strokeWidth="1.1"
          strokeOpacity="0.75"
          vectorEffect="non-scaling-stroke"
        />

        {/* Secondary Curve Endpoint Marker */}
        <circle
          ref={haloRef}
          cx={isMobile ? "780" : "640"}
          cy={isMobile ? "495" : "475"}
          r={isMobile ? "6" : "7"}
          fill="#2627c0"
          fillOpacity="0.2"
        />
        <circle
          ref={markerRef}
          cx={isMobile ? "780" : "640"}
          cy={isMobile ? "495" : "475"}
          r={isMobile ? "2.5" : "3"}
          fill="#2627c0"
        />

        {/* Path A — Primary Electric Blue Curve */}
        <path
          ref={primaryPathRef}
          d={
            isMobile
              ? "M 100 610 C 400 615 850 585 1300 560 C 1550 545 1750 535 1860 530"
              : "M 170 715 C 450 710 850 655 1250 600 C 1520 560 1740 535 1860 520"
          }
          fill="none"
          stroke="#2627c0"
          strokeWidth={isMobile ? "1.2" : "1.3"}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
