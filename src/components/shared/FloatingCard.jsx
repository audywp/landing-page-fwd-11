export const FloatingCard = ({ count, title }) => {
  return (
    <div className='bg-background border border-white/7 rounded-2xl px-4 py-3 flex flex-col justify-center'>
      <p className='text-2xl font-bold'>{count} +</p>
      <p>{title}</p>
    </div>
  );
};
