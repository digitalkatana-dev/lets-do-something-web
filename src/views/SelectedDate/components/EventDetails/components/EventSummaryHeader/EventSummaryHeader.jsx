import React from 'react';

const EventSummaryHeader = ({ selectedEvent }) => {
  return (
    <header className='event-summary-head'>
      <h3 className='rsvp-details'>
        {selectedEvent?.type} @ {selectedEvent?.location}
      </h3>
      <h4 className='rsvp-details'>
        Hosted by: {selectedEvent?.createdBy?.firstName}{' '}
        {selectedEvent?.createdBy?.lastName}
      </h4>
    </header>
  );
};

export default EventSummaryHeader;
