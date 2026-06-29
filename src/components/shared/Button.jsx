export const Button = ({ title, rightIcon, leftIcon, type = 'filled' }) => {
  return (
    <button
      className={`${type === 'filled' ? 'bg-primary' : 'bg-transparent text-primary border border-white/7'} px-6 py-2 text-black rounded-2xl flex gap-3 items-center`}
    >
      {leftIcon ? leftIcon : null}
      {title}
      {rightIcon ? rightIcon : null}
    </button>
  );
};
