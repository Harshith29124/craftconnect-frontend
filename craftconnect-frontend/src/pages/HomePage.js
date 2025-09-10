// pages/HomePage.js
import React from 'react';
import Header from '../components/Header';
import VoiceInterface from '../components/VoiceInterface';

const HomePage = () => {
  return (
    <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <VoiceInterface />
      </div>
    </div>
  );
};

export default HomePage;
