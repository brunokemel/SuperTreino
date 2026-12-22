import { useId, useState } from "react";
import { styled } from "styled-components";
const photos = import.meta.glob<string>("./faces/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
  query: "?url",
});
const Figure = styled.svg`
  display: block;
  flex: none;
  border-radius: 50%;
  background: #ffe6d4;
`;
export function profileKey(identity: string) {
  const email = identity.trim().toLowerCase();
  let code = 2166136261;
  for (const char of email)
    code = Math.imul(code ^ char.charCodeAt(0), 16777619);
  return "atleta-" + (code >>> 0).toString(36);
}
export const jerseys = [
  "#ff6728",
  "#2974db",
  "#7e50dc",
  "#008568",
  "#db355c",
  "#282832",
];
export function Avatar({
  identity,
  size = 38,
  variant,
}: {
  identity: string;
  size?: number;
  variant?: number;
}) {
  const id = useId();
  const key = profileKey(identity);
  const seed = Array.from(key).reduce(
    (n, c) => (31 * n + c.charCodeAt(0)) >>> 0,
    0,
  );
  const photo = Object.entries(photos).find(
    ([file]) => file.split("/").pop()?.split(".")[0] === key,
  )?.[1];
  const color = jerseys[(variant ?? seed) % jerseys.length];
  const skin = ["#edb38a", "#99573b", "#c8835c", "#75412e"][(seed >> 4) & 3];
  const [missing, setMissing] = useState("");
  return (
    <Figure
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-label="Avatar do atleta"
      role="img"
    >
      <defs>
        <clipPath id={id}>
          <circle cx="50" cy="38" r="28" />
        </clipPath>
      </defs>
      <path
        d="M30 70L17 82 7 67M70 70L83 82 93 67"
        stroke={skin}
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M19 100L23 71Q50 52 77 71L81 100Z" fill={color} />
      <path d="M37 68Q50 81 63 68" fill="none" stroke="white" strokeWidth="3" />
      <text
        x="50"
        y="93"
        textAnchor="middle"
        fill="white"
        fontSize="16"
        fontWeight="800"
      >
        {String((seed % 99) + 1).padStart(2, "0")}
      </text>
      <circle cx="50" cy="38" r="28" fill={skin} />
      <path
        d={
          seed % 2
            ? "M22 36Q14 4 47 7Q86 1 78 39L65 23Q41 34 30 25Z"
            : "M22 36Q18 6 49 7Q83 5 78 36L68 24H32Z"
        }
        fill="#272121"
      />
      <path
        d="M39 38v4m22-4v4M42 51Q50 58 58 51"
        stroke="#231a19"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {photo && identity.trim() && missing !== key && (
        <image
          key={key}
          href={photo}
          onError={() => setMissing(key)}
          x="22"
          y="10"
          width="56"
          height="56"
          preserveAspectRatio="xMidYMid slice"
          clipPath={"url(#" + id + ")"}
        />
      )}
    </Figure>
  );
}
