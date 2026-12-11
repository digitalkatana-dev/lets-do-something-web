import React from 'react';

const Panel = ({ children, value, index, ...others }) => (
  <div
    id={`tabpanel-${index}`}
    role='tabpanel'
    hidden={value !== index}
    aria-labelledby={`tab-${index}`}
    {...others}
  >
    {value === index && children}
  </div>
);

export default Panel;
