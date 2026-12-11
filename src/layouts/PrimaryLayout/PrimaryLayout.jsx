import React from 'react';
import { Container } from '@mui/material';
import Topbar from '../../components/Topbar';
import TopbarMenu from '../../components/TopbarMenu';
import './primary.scss';

const PrimaryLayout = ({ children }) => {
  return (
    <Container id='primary-layout' maxWidth='xl'>
      <Topbar />
      <TopbarMenu />
      <main id='layout-content'>{children}</main>
    </Container>
  );
};

export default PrimaryLayout;
