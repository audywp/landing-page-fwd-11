export const CardStatistic = ({ title, subTitle, desc, typeValueTitle = '+' }) => {
  return (
    <div>
      <h2 className='text-2xl font-bold'>
        {title} {typeValueTitle}
      </h2>

      <h3 className='font-bold'>{subTitle}</h3>

      <p>{desc}</p>
    </div>
  );
};
