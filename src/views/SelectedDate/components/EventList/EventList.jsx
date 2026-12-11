import React from 'react';
import Paper from '../../../../components/Paper';
import EventTemplate from '../../../../components/EventTemplate';
import './list.scss';

const EventList = ({ dayEvents }) => (
  <Paper id='event-list'>
    {dayEvents?.map((item) => (
      <EventTemplate key={item._id} data={item} type='day' />
    ))}
  </Paper>
);

export default EventList;
