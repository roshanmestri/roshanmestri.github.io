import { profile } from "@/content/site";

// Code lines on the monitor: [x, y, width, colour]
const code: [number, number, number, string][] = [
  [152, 172, 34, "#ff9280"],
  [190, 172, 30, "#a9d8b8"],
  [162, 186, 22, "#f6d365"],
  [188, 186, 38, "#f7faf4"],
  [172, 200, 44, "#a9d8b8"],
  [172, 214, 26, "#ff9280"],
  [202, 214, 20, "#f6d365"],
  [172, 228, 48, "#f7faf4"],
  [162, 242, 24, "#f6d365"],
  [162, 256, 40, "#a9d8b8"],
  [152, 270, 28, "#ff9280"],
  [152, 284, 18, "#f7faf4"],
];

/** A frontend developer's desk: code on the left of the monitor, the page it makes on the right. */
export function DeskIllustration() {
  return (
    <svg
      viewBox="0 0 520 462"
      role="img"
      aria-label={`Illustration of a developer's desk with "${profile.tag}" written on the wall above it`}
      className="mx-auto block w-full max-w-md lg:max-w-none"
    >
      {/* wall */}
      <path d="M40 358V230a220 220 0 0 1 440 0v128z" fill="#215141" />
      {/* <text x="260" y="112" textAnchor="middle" fontSize="60" fill="#f6d365" className="font-hand">
        {profile.tag}
      </text> */}

      {/* monitor */}
      <path d="M238 312h44l6 38h-56z" fill="#0b2018" />
      <rect x="212" y="346" width="96" height="10" rx="5" fill="#0b2018" />
      <rect x="130" y="146" width="260" height="172" rx="12" fill="#0b2018" />
      <rect x="140" y="156" width="240" height="152" rx="4" fill="#fbfaf2" />
      <path d="M144 156h92v152h-92a4 4 0 0 1-4-4V160a4 4 0 0 1 4-4z" fill="#14231c" />
      {code.map(([x, y, width, fill]) => (
        <rect key={`${x}-${y}`} x={x} y={y - 3} width={width} height="5" rx="2.5" fill={fill} />
      ))}
      {/* the page */}
      <circle cx="252" cy="169" r="4" fill="#1f6b4a" />
      <path d="M312 169h14M332 169h14M352 169h14" stroke="#b9c8bd" strokeWidth="4" strokeLinecap="round" />
      <rect x="248" y="182" width="120" height="60" rx="6" fill="#a9d8b8" />
      <g fill="none" stroke="#12372a" strokeWidth="2.6">
        <ellipse cx="308" cy="212" rx="23" ry="8.8" />
        <ellipse cx="308" cy="212" rx="23" ry="8.8" transform="rotate(60 308 212)" />
        <ellipse cx="308" cy="212" rx="23" ry="8.8" transform="rotate(120 308 212)" />
      </g>
      <circle cx="308" cy="212" r="4" fill="#12372a" />
      <path d="M251 256h80" stroke="#14231c" strokeWidth="6" strokeLinecap="round" />
      <path d="M250 269h112M250 278h84" stroke="#b9c8bd" strokeWidth="4" strokeLinecap="round" />
      <rect x="248" y="287" width="40" height="13" rx="6.5" fill="#ff9280" />

      {/* plant */}
      <g fill="#8cc79f">
        <path d="M88 322C82 290 64 276 50 272c0 24 14 42 38 50z" />
        <path d="M90 322c-8-34-2-58 8-72 12 20 12 48-8 72z" fill="#a9d8b8" />
        <path d="M92 322c2-28 16-44 32-48 2 22-8 40-32 48z" />
      </g>
      <path d="M66 320h48l-6 36H72z" fill="#ff9280" />
      <rect x="62" y="314" width="56" height="10" rx="4" fill="#e87b69" />

      {/* chai */}
      <path d="M426 304c-6-8 6-12 0-21M440 304c-6-8 6-12 0-21" fill="none" stroke="#bfd3c5" strokeWidth="3" strokeLinecap="round" />
      <path d="M449 325h6a9 9 0 0 1 0 18h-7" fill="none" stroke="#f7faf4" strokeWidth="5" />
      <path d="M416 314h34v32a10 10 0 0 1-10 10h-14a10 10 0 0 1-10-10z" fill="#f7faf4" />
      <path d="M416 327h34v8h-34z" fill="#f6d365" />

      {/* desk */}
      <path d="M392 368h16l10 86h-12zM460 368h16l-6 86h-12z" fill="#b87f4e" />
      <rect x="56" y="368" width="112" height="86" rx="4" fill="#b87f4e" />
      <path d="M56 411h112" stroke="#12372a" strokeWidth="3" />
      <path d="M102 390h20M102 433h20" stroke="#f6d365" strokeWidth="5" strokeLinecap="round" />
      <rect x="14" y="356" width="492" height="15" rx="7.5" fill="#dca571" />
      <path d="M4 455h512" stroke="#376351" strokeWidth="4" strokeLinecap="round" />

      {/* football */}
      <clipPath id="ball">
        <circle cx="290" cy="427" r="26" />
      </clipPath>
      <circle cx="290" cy="427" r="26" fill="#f7faf4" />
      <g clipPath="url(#ball)" fill="#14231c" stroke="#14231c" strokeWidth="2" strokeLinejoin="round">
        <path d="M290 417l9.500 6.900-3.600 11.200h-11.800l-3.600-11.200z" />
        <path d="M290 417v-9M299.500 423.900l8.600-2.800M295.900 435.100l5.300 7.300M284.100 435.100l-5.300 7.300M280.500 423.900l-8.600-2.800" />
        <path d="M290 408l-9-5 2-6h14l2 6zM308.100 421.100l1.900-10.200 6.300.1 4.300 13.300-5 3.900zM301.200 442.400l10.300-1.300 1.800 6-11.300 8.200-5.200-3.500zM278.800 442.400l-10.300-1.300-1.800 6 11.300 8.200 5.200-3.500zM271.900 421.100l-1.900-10.200-6.300.1-4.300 13.300 5 3.900z" />
      </g>
    </svg>
  );
}
