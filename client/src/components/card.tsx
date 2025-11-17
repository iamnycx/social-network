export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: String;
}) {
  return (
    <div className={`border rounded-md w-md mx-auto p-10 ${className}`}>
      {children}
    </div>
  );
}
