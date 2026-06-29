import { IoCodeSlashOutline } from 'react-icons/io5';
import { GoDatabase } from 'react-icons/go';
import { Card } from '../shared/Card';

const skills = [
  {
    id: 1,
    icon: <IoCodeSlashOutline />,
    title: 'Frontend',
    techstack: ['React', 'Nextjs', 'Typescript', 'Tailwind Css', 'Graphql', 'Vite', 'Framer Motion'],
  },
  {
    id: 2,
    icon: <GoDatabase />,
    title: 'Backend',
    techstack: ['Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'REST / gRPC'],
  },
  {
    id: 3,
    icon: <GoDatabase />,
    title: 'Backend',
    techstack: ['Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'REST / gRPC'],
  },
  {
    id: 4,
    icon: <GoDatabase />,
    title: 'Backend',
    techstack: ['Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'REST / gRPC'],
  },
  {
    id: 5,
    icon: <GoDatabase />,
    title: 'Backend',
    techstack: ['Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka', 'REST / gRPC'],
  },
];

export const SkillSection = () => {
  return (
    <div className='flex flex-col gap-20'>
      <div>
        <p className='mb-4'>Technical Skills</p>

        <h1 className='text-5xl'>
          The full stack, <span className='text-kimberly'>and then some.</span>
        </h1>
      </div>

      <div className='grid grid-cols-3 gap-6'>
        {skills.map((skill) => {
          return (
            <Card key={skill.id}>
              <div className='flex gap-4 items-center mb-6'>
                {skill.icon}
                <p className='font-bold'>{skill.title}</p>
              </div>

              <div className='flex flex-wrap gap-2'>
                {skill.techstack.map((tech, index) => {
                  return (
                    <div
                      className=' border border-white/7 rounded-full px-3 py-1'
                      key={skill.id + tech + index}
                    >
                      <p className='text-xs'>{tech}</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
