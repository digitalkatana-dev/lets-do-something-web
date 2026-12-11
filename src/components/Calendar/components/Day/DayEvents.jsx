const SCROLL_AFTER_CHARS = 8;

const DayEvents = ({ events }) => (
  <section className='events'>
    {events.map((event) => {
      const eventString = `${event.type} @ ${event.location}`;

      return (
        <div
          key={event._id}
          style={{ backgroundColor: event.label }}
          className='day-event'
        >
          <div
            className={
              eventString.length > SCROLL_AFTER_CHARS
                ? 'event-location scrolled'
                : 'event-location'
            }
            style={{ color: event.label === 'gold' ? 'black' : 'whitesmoke' }}
          >
            {eventString}
          </div>
        </div>
      );
    })}
  </section>
);

export default DayEvents;
