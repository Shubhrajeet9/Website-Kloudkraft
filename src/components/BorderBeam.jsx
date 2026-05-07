import React from "react";

export const BorderBeam = ({
  className = "",
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  delay = 0,
}) => {
  return (
    <div
      style={{
        "--duration": `${duration}s`,
        "--delay": `${delay}s`,
        "--color-from": colorFrom,
        "--color-to": colorTo,
        "--border-width": `${borderWidth}px`,
      }}
      className={`absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden ${className}`}
    >
      {/* 
        This mask-based approach uses a rotating conic gradient behind a mask that only exposes the border area.
        It is much more reliable across browsers than offset-path: rect() which can float incorrectly.
      */}
      <div 
        className="absolute inset-0 rounded-[inherit] p-[var(--border-width)] [mask-clip:content-box,border-box] [mask-composite:exclude] [mask-image:linear-gradient(white,white),linear-gradient(white,white)]"
      >
        <div 
          className="absolute inset-[-100%] animate-[spin_var(--duration)_linear_infinite]"
          style={{
            animationDelay: "var(--delay)",
            background: "conic-gradient(from 0deg, transparent 70%, var(--color-to) 85%, var(--color-from) 100%)"
          }}
        />
      </div>
    </div>
  );
};
