import { Button } from '../shared/Button';
import { FaArrowRightLong, FaRegEnvelope } from 'react-icons/fa6';
import { BsDownload } from 'react-icons/bs';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaMapMarkerAlt } from 'react-icons/fa';
import Alex from '../../assets/images/alex.png';
import { FloatingCard } from '../shared/FloatingCard';
import { Badge } from '../shared/Badge';

export const Hero = () => {
  return (
    <main className='flex items-center justify-between'>
      {/* left section */}
      <div className='flex flex-col gap-6 flex-1'>
        <Badge title={'Available for new opportunities'} />

        <div>
          <h1 className='text-6xl mb-4'>
            Building{' '}
            <span className='block bg-linear-to-r from-main-blue to-secondary-purple bg-clip-text text-transparent'>
              software
            </span>
            that scales.
          </h1>

          <p className='max-w-120'>
            Senior Software Engineer with 7+ years building high- performance distributed systems, developer tools, and
            product experiences used by millions. Currently at <span className='font-bold'>Stripe</span>.
          </p>
        </div>

        <div className='flex gap-4'>
          <Button
            title={'View Projects'}
            rightIcon={<FaArrowRightLong />}
          />
          <Button
            type='outlined'
            title={'Download CV'}
            leftIcon={<BsDownload />}
          />
        </div>

        <div className='flex gap-6 items-center'>
          <a
            href='https://github.com/audywp'
            target='_blank'
          >
            <FiGithub className='text-2xl text-kimberly' />
          </a>
          <a
            href='https://linkedin.com'
            target='_blank'
          >
            <FiLinkedin className='text-2xl text-kimberly' />
          </a>
          <a
            href='https://github.com/audywp'
            target='_blank'
          >
            <FaRegEnvelope className='text-2xl text-kimberly' />
          </a>

          <div className='flex gap-3 items-center'>
            <FaMapMarkerAlt className=' text-kimberly' />
            <p className='text-kimberly'>San Francisco, CA</p>
          </div>
        </div>
      </div>
      {/* right section */}
      <div className='flex-1 flex justify-end '>
        <div
          style={{ backgroundImage: `url(${Alex})`, backgroundSize: 'cover' }}
          className={`w-94 h-94 relative rounded-2xl`}
        >
          <div className='absolute top-[15%] -left-8'>
            <FloatingCard
              count={7}
              title={'Years exp'}
            />
          </div>

          <div className='absolute bottom-[10%] -right-8'>
            <FloatingCard
              count={50}
              title={'Projects'}
            />
          </div>

          <div className='absolute left-[10%] -bottom-4'>
            <Badge
              title={'Open to work'}
              width={65}
            />
          </div>
        </div>
      </div>
    </main>
  );
};
