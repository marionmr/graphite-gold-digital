import { useId } from "react";

export function ServiceArt({ index }: { index: number }) {
  const key = useId();
  const glass = `url(#${key}g)`,
    edge = `url(#${key}e)`;
  return (
    <svg
      className="df-service-art"
      aria-hidden
      viewBox="0 0 84 80"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={key + "g"} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#518cff" stopOpacity=".93" />
          <stop offset=".46" stopColor="#1648e4" stopOpacity=".76" />
          <stop offset="1" stopColor="#0b1c6b" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id={key + "e"} x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#d0f2ff" />
          <stop offset=".43" stopColor="#76a3ff" />
          <stop offset="1" stopColor="#2354e8" />
        </linearGradient>
      </defs>
      <g fill={glass} stroke={edge} strokeWidth="1.45">
        {index === 0 && (
          <g transform="skewY(-12) translate(0 9)">
            <rect x="25" y="12" width="49" height="39" rx="5" opacity=".6" />
            <rect x="10" y="23" width="51" height="40" rx="5" />
            <path d="M11 33H60" stroke="#adccff" />
            <path d="M17 28H18 M22 28H23 M27 28H28" stroke="white" strokeWidth="2" />
            <path
              d="m29 43-5 5 5 5m12-10 5 5-5 5m-8 2 4-14"
              stroke="#e1edff"
              fill="none"
              strokeWidth="2.1"
            />
          </g>
        )}
        {index === 1 && (
          <>
            {[0, 1, 2].map((n) => (
              <g key={n} transform={`translate(${12 + n * 19},${51 - n * 13})`}>
                <path d={`M0 4 9 0 17 4V${17 + n * 10}L8 ${21 + n * 10} 0 ${17 + n * 10}Z`} />
                <path d={`M0 4 8 8 17 4M8 8V${21 + n * 10}`} />
              </g>
            ))}
            <path d="m9 40 20-20 8 7L58 7m-13 0h13v13" strokeWidth="3" fill="none" />
          </>
        )}
        {index === 2 && (
          <>
            <ellipse cx="42" cy="61" rx="31" ry="10" opacity=".75" />
            <ellipse cx="42" cy="60" rx="17" ry="5" />
            <path d="M42 61Q20 40 20 29a22 22 0 0 1 44 0Q64 42 42 61Z" />
            <circle cx="42" cy="29" r="9" stroke="#c6e4ff" fill="#122263" />
          </>
        )}
        {index === 3 && (
          <>
            <path
              d="m43 9 25 10v17Q67 54 43 70 17 56 17 36V19Z"
              opacity=".65"
              transform="translate(6 -3)"
            />
            <path d="m38 12 25 10v17Q62 57 38 72 12 58 12 39V22Z" />
            <path d="m26 40 8 8 16-18" fill="none" stroke="#d7efff" strokeWidth="3.6" />
          </>
        )}
      </g>
    </svg>
  );
}
