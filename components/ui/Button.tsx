import clsx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "px-6 py-3 rounded-xl font-semibold transition-all duration-300",
        variant === "primary"
          ? "bg-blue-600 hover:bg-blue-700 text-white"
          : "border border-gray-500 hover:border-white text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}