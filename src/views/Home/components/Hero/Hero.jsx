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
						? 'https://player.vimeo.com/external/438686620.sd.mp4?s=5ea7ab27d60b88010819922022532f2ccaf7ef08&amp;profile_id=164&amp;oauth2_token_id=57447761'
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
