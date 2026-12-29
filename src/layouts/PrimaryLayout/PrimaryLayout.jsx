import React from 'react';
import { Container } from '@mui/material';
import { isMobile } from 'react-device-detect';
import Topbar from '../../components/Topbar';
import TopbarMenu from '../../components/TopbarMenu';
import './primary.scss';

const PrimaryLayout = ({ children }) => {
  const mobileStyle = {
    paddingBottom: isMobile ? '80px' : 0,
  };

  return (
    <Container id='primary-layout' maxWidth='xl'>
      <Topbar />
      <TopbarMenu />
      <main id='layout-content' style={mobileStyle}>
        {children}
      </main>
    </Container>
  );
};

export default PrimaryLayout;
