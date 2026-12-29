import React from 'react';
import { isAndroid } from 'react-device-detect';
import { TypeAnimation } from 'react-type-animation';
import brunch from '../../../../assets/brunch.mp4';
import './hero.scss';

const Hero = () => {
  return (
    <section id='hero'>
      <video
        src={
          isAndroid
            ? 'https://res.cloudinary.com/dk9gbz4ag/video/upload/v1798514871/brunch_dz9qrs.mp4'
            : brunch
        }
        loop
        playsInline
        muted
        autoPlay
      />
      <h1 className='responsive-h1'>
        Let's{' '}
        <TypeAnimation
          cursor
          sequence={[
            'Do Brunch!',
            2000,
            'Go to the Movies!',
            2000,
            'Go Roller Skating',
            2000,
            'Do Something!!!',
            5000,
          ]}
          wrapper='span'
          repeat={Infinity}
        />
      </h1>
    </section>
  );
};

export default Hero;
