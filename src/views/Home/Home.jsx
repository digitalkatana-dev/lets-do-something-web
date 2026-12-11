import React from 'react';
import Hero from './components/Hero';
import Seasonal from './components/Seasonal';
import UpNext from './components/UpNext';
import Schedule from './components/Schedule';
import Memories from './components/Memories';
import Footer from '../../components/Footer';
import './home.scss';

const Home = () => {
  return (
    <div id='home'>
      <Hero />
      <Seasonal />
      <UpNext />
      <Schedule />
      <Memories />
      <Footer />
    </div>
  );
};

export default Home;
