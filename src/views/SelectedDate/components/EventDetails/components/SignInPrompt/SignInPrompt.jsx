import React from 'react';
import TextInput from '../../../../../../components/TextInput';

const SignInPrompt = ({ label, icon, selectedEvent }) => {
  const Icon = icon;

  return (
    <section className='detail-section'>
      <TextInput
        label={label}
        leftIcon={<Icon className='icon' />}
        variant='standard'
        placeholder={`Sign in to ${selectedEvent ? 'RSVP' : 'create an event'}!`}
        fullWidth
        disabled
        center
      />
    </section>
  );
};

export default SignInPrompt;
