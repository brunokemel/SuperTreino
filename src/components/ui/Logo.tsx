export function Logo({ size }: { size: number }) {
  return (
    <img
      src="/capas/logoTreino.webp"
      width={size}
      height={size}
      alt="Super Treinos"
      style={{ objectFit: "contain", display: "block", borderRadius: "16%" }}
    />
  );
}
