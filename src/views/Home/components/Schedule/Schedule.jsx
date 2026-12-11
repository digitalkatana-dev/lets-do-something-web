import React from 'react';
import Calendar from '../../../../components/Calendar';
import GuestList from './components/GuestList';
import './schedule.scss';

const Schedule = () => {
	return (
		<section id='schedule'>
			<Calendar />
			<GuestList />
		</section>
	);
};

export default Schedule;
