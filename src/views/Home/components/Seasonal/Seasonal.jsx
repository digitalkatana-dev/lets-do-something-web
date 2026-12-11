import React from 'react';
import {
	getSeasonalGreeting,
	getSeasonalImageFile,
} from '../../../../util/getSeasonalImage';
import './seasonal.scss';

const Seasonal = () => {
	return (
		<section id='seasonal'>
			<img src={getSeasonalImageFile()} alt='seasonal' />
			<h2 className='responsive-h2'>{getSeasonalGreeting()}</h2>
		</section>
	);
};

export default Seasonal;
