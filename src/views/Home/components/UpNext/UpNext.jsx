import React from 'react';
import { useSelector } from 'react-redux';
import { TypeAnimation } from 'react-type-animation';
import Loading from '../../../../components/Loading';
import dayjs from 'dayjs';
import './next.scss';

const UpNext = () => {
	const { loading, currentEvents } = useSelector((state) => state.calendar);
	return (
		<section id='up-next'>
			<h4 className='responsive-h4'>
				Up Next:{' '}
				{loading ? (
					<Loading size={20} style={{ marginBottom: -5, marginLeft: 5 }} />
				) : !loading && currentEvents?.length > 0 ? (
					<TypeAnimation
						cursor
						sequence={[
							dayjs(currentEvents[0]?.date).format('MMM DD, YYYY'),
							2000,
							`${currentEvents[0]?.type} @ ${currentEvents[0]?.location}`,
							4000,
						]}
						wrapper='span'
						repeat={Infinity}
					/>
				) : (
					'TBD'
				)}
			</h4>
		</section>
	);
};

export default UpNext;
