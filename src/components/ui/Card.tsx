interface Props {
  className?: string;
  children: React.ReactNode;
}

export function Card({ className = '', children }: Props) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className}`}>
      {children}
    </div>
  );
}
