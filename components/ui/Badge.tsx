type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span className="px-4 py-1 rounded-full bg-blue-600/20 text-blue-400 text-sm font-medium border border-blue-500/40">
      {children}
    </span>
  );
}