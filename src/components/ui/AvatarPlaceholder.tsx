export function AvatarPlaceholder({
  initials,
  size = 160,
}: {
  initials: string;
  size?: number;
}) {
  return (
    <div
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full border-4 border-surface bg-accent/20 font-heading text-4xl font-bold text-accent"
    >
      {initials}
    </div>
  );
}
