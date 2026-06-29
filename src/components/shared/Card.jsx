export const Card = ({ children, className }) => {
  return <div className={`p-6 border border-white/7 rounded-2xl bg-cinder ${className}`}>{children}</div>;
};
