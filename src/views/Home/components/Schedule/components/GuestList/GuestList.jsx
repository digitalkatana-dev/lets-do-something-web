import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { guestListEvents } from '../../../../../../util/helpers';
import guestBook from '../../../../../../assets/guest-book.png';
import './guests.scss';

const GuestList = () => {
	const { allEvents, selectedEvent, guestList } = useSelector(
		(state) => state.calendar,
	);
	const dispatch = useDispatch();

	const errorHandler = () => {};

	return (
		<section id='guests'>
			<div className='book-wrapper'>
				<img src={guestBook} alt='' />
				<div className='overlay'>
					<header>
						<h3>Guest Book</h3>
					</header>
					{selectedEvent ? (
						<div className='current-events'>
							<span className='details'>
								{selectedEvent?.type} @ {selectedEvent?.location} on{' '}
								{selectedEvent?.date}
							</span>
							{guestList?.map((guest) => (
								<span key={guest._id}>
									{guest.headCount - 1 > 0 ? (
										<>
											{guest.name} + {guest.headcount - 1} guest(s)
										</>
									) : (
										<>{guest.name}</>
									)}
								</span>
							))}
						</div>
					) : (
						allEvents &&
						guestListEvents(allEvents, errorHandler).map((event) => (
							<div key={event._id} className='current-events'>
								<span className='details'>{event.details}</span>
								{event.confirmedGuests?.map((guest) => (
									<span key={guest._id}>
										{guest.headCount - 1 > 0 ? (
											<>
												{guest.name} + {guest.headCount - 1} guest(s)
											</>
										) : (
											<>{guest.name}</>
										)}
									</span>
								))}
							</div>
						))
					)}
				</div>
			</div>
		</section>
	);
};

export default GuestList;
