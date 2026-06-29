import { Button } from '../shared/Button';
import Light from '../../assets/icon/light.svg';

const Navbar = () => {
  return (
    <nav className='fixed top-0 w-[calc(100%-384px-384px)] flex justify-between items-center z-10 backdrop-blur-md'>
      <h3>
        <a href='#'>Audy's</a>
      </h3>

      <div className='flex gap-6'>
        <a href='#about-me-section'>About</a>
        <a href='#skill-tech-section'>Skills</a>
        <a href='#'>Projects</a>
        <a href='#'>Experience</a>
        <a href='#'>Contact</a>
      </div>

      <div className='flex gap-4'>
        <img
          alt='theme-config'
          src={Light}
        />

        <Button title='Hire Me' />
      </div>
    </nav>
  );
};

export default Navbar;
