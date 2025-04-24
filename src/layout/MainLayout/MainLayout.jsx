import React from 'react';
import Header from '../Header';

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ padding: '1rem' }}>
        {children}
      </main>
      {/* Futuro: <Footer /> */}
    </>
  );
};

export default MainLayout;
