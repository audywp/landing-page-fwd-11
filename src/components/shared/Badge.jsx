export const Badge = ({ title, width = 70 }) => {
  return (
    <div
      className={`bg-background border border-white/7 flex gap-3 items-center w-${width} justify-center py-2 px-4 rounded-2xl`}
    >
      <span className='h-1.5 w-1.5 rounded-full bg-jade ' />
      <p>{title}</p>
    </div>
  );
};
