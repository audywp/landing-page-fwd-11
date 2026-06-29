import { Button } from '../shared/Button';
import { FaRegEnvelope } from 'react-icons/fa6';
import { FiLinkedin } from 'react-icons/fi';
import { Card } from '../shared/Card';
import { CardStatistic } from '../shared/CardStatistic';

const dataStatistic = [
  {
    total: 7,
    type: '+',
    subTitle: 'Years of Experience',
    desc: 'Across startups to FAANG',
  },

  {
    total: 50,
    type: '+',
    subTitle: 'Projects Shipped',
    desc: 'From prototypes to 10M+ users',
  },

  {
    total: 99.9,
    type: '%',
    subTitle: 'Service Uptime',
    desc: 'On critical infrastructure',
  },

  {
    total: '8k',
    type: '+',
    subTitle: 'GitHub Stars',
    desc: 'Across open-source projects',
  },
];

export const AboutMe = () => {
  return (
    <div className='flex gap-20'>
      {/* left section */}
      <div className=' flex flex-col gap-4'>
        <p>About Me</p>
        <h1 className='text-5xl'>
          Crafting systems that <span className='text-kimberly block'>outlast their authors.</span>
        </h1>

        <p className='text-kimberly'>
          I'm a software engineer who cares about the craft. My work spans distributed systems, developer tooling, and
          consumer product — and I've shipped across the full stack at companies ranging from early-stage startups to
          billion-dollar platforms.
        </p>

        <p className='text-kimberly'>
          I believe great software is invisible: it never makes users think about infrastructure, never fails at the
          wrong moment, and handles edge cases gracefully. I design for the developer who'll maintain the code six
          months later — and for the user who should never notice the system at all.
        </p>

        <div className='mt-4 flex gap-4'>
          <Button
            title={'Get In Touch'}
            leftIcon={<FaRegEnvelope />}
          />

          <Button
            title={'Linkedin'}
            leftIcon={<FiLinkedin />}
          />
        </div>
      </div>

      {/* Right Section */}
      <div className='grid grid-cols-[252px_252px] gap-4  grid-rows-[160px_160px]'>
        {dataStatistic.map((statistic) => {
          return (
            <Card key={statistic.total}>
              <CardStatistic
                title={statistic.total}
                subTitle={statistic.subTitle}
                desc={statistic.desc}
                typeValueTitle={statistic.type}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
};
