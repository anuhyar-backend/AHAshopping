export function LogoMark({
  width = 66,
  height = 34,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 150 70"
      className={className}
      aria-hidden="true"
      style={{ background: "#fff", borderRadius: 8 }}
    >
      <path d="M62 18c-6-8-2-16 6-18 2 8-1 14-6 18z" fill="#2fa84f" />
      <path d="M75 15c-2-9 4-15 11-14-1 8-6 13-11 14z" fill="#f2a20c" />
      <path d="M68 16c-8-3-10-10-6-15 6 3 8 9 6 15z" fill="#1d6fd8" />
      <path d="M80 17c4-7 11-8 15-4-5 5-10 6-15 4z" fill="#e53a8b" />
      <text
        x="75"
        y="62"
        textAnchor="middle"
        fontFamily="Playfair Display,Georgia,serif"
        fontWeight="700"
        fontSize="48"
      >
        <tspan fill="#e0182f">A</tspan>
        <tspan fill="#2747c9">H</tspan>
        <tspan fill="#e0182f">A</tspan>
      </text>
    </svg>
  );
}
