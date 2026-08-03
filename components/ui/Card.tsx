type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-gray-800 bg-gray-900/60 backdrop-blur-md p-6 hover:border-blue-500 transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}