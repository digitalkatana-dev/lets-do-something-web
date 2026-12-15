import React from 'react';
import { useSelector } from 'react-redux';
import Carousel from '../../../../components/Carousel';
import './memories.scss';

const Memories = () => {
  const { allMemories } = useSelector((state) => state.memory);

  return (
    <section id='memories'>
      <header>
        <h3>Memories</h3>
      </header>
      <div
        className={
          allMemories?.length > 0
            ? 'memory-container'
            : 'memory-container empty'
        }
      >
        {allMemories?.length > 0 ? (
          <Carousel memories={allMemories} />
        ) : (
          <h2>No memories yet, would you like to share?</h2>
        )}
      </div>
    </section>
  );
};

export default Memories;
