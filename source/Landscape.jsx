import React from "react";
export default React.memo(function Landscape() {
  let seed = 73;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return (
    <svg className="scene" viewBox="0 0 1000 200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#c1a6de" />
          <stop offset=".66" stopColor="#ffdda9" />
        </linearGradient>
        <linearGradient id="mist">
          <stop stopColor="#f0e6fa" />
          <stop offset=".35" stopColor="#f0e6fa" stopOpacity=".96" />
          <stop offset=".73" stopColor="#ffdab1" stopOpacity="0" />
        </linearGradient>
        <filter id="grain">
          <feTurbulence baseFrequency=".55" numOctaves="3" />
        </filter>
      </defs>
      <path fill="url(#sky)" d="M0 0H1000V200H0Z" />
      <circle cx="739" cy="88" r="44" fill="#fff5cd" />
      {["#d4a6bd", "#b38ab9", "#926ca6", "#73548c", "#4e376a", "#321f4c"].map(
        (color, i) => {
          let y = 0,
            points = "",
            trees = "";
          for (let x = 0; x <= 1000; x += 2) {
            y = y * 0.94 + rand() * 4 - 2;
            let h =
              113 +
              i * 19 -
              Math.abs(x - 733) * 0.21 +
              17 * Math.sin(x / 46 + i * 2) +
              9 * Math.cos(x / 23 + i) +
              y;
            points += x + "," + h + " ";
            if (i > 2) {
              let t = (rand() ** 3 * 26 + 3) * (i - 2) * 0.44;
              trees +=
                "M" +
                x +
                " " +
                (h - t) +
                "l-" +
                t * 0.17 +
                " " +
                (t + 4) +
                "h" +
                t * 0.34 +
                "Z";
            }
          }
          return (
            <g key={i} fill={color}>
              <polygon points={points + "1000,250 0,250"} />
              <path d={trees} />
            </g>
          );
        },
      )}
      <path fill="url(#mist)" d="M0 0H1000V200H0Z" />
      <path filter="url(#grain)" opacity=".12" d="M0 0H1000V200H0Z" />
      {[
        [600, 53],
        [626, 42],
        [641, 59],
        [578, 68],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          d="M-7 -3Q-2 -3 0 1Q2 -4 8 -5Q3 -3 0 3Z"
          fill="#392353"
        />
      ))}
    </svg>
  );
});
