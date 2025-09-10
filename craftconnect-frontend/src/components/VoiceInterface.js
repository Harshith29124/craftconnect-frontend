// components/VoiceInterface.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ListeningAnimation from './ListeningAnimation';

const VoiceInterface = () => {
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [showInput, setShowInput] = useState(false);
  const navigate = useNavigate();

  const handleMicrophoneClick = () => {
    setIsListening(!isListening);
    
    // Simulate voice processing
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        navigate('/insights');
      }, 3000);
    }
  };

  const handleInputSubmit = () => {
    if (inputText.trim()) {
      navigate('/insights');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleInputSubmit();
    }
  };

  return (
    <main 
      className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center"
      style={{
        backgroundImage: "url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3e%3cpath fill=%27none%27 stroke=%27%23fef3e9%27 stroke-width=%271%27 d=%27M10 90 C 20 100, 40 100, 50 90 S 70 80, 80 90%27/%3e%3c/svg%3e')"
      }}
    >
      <div className="w-full max-w-lg">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
          How can I help you today?
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-8 text-[var(--text-secondary)]">
          Tap the microphone to speak about your business.
        </p>
        
        <div className="mt-10 flex flex-col items-center justify-center gap-2">
          <button 
            onClick={handleMicrophoneClick}
            className="group relative flex h-20 w-20 sm:h-24 sm:w-24 cursor-pointer items-center justify-center rounded-full bg-[var(--primary-color)] text-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[var(--primary-hover-color)] focus:outline-none focus:ring-4 focus:ring-[var(--primary-color)]/50"
          >
            <span className="absolute h-full w-full animate-ping rounded-full bg-[var(--primary-color)] opacity-20"></span>
            <svg fill="currentColor" height="32" width="32" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="sm:h-10 sm:w-10">
              <path d="M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V232a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z"/>
            </svg>
          </button>
          
          {isListening && <ListeningAnimation />}
          
          <div className="mt-4 flex items-center justify-center w-full">
            <div className="relative w-full max-w-xs group">
              <button 
                onClick={() => setShowInput(!showInput)}
                className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[var(--secondary-color)] p-2 text-[var(--text-secondary)] transition-all hover:bg-orange-200 hover:text-[var(--text-primary)] ${showInput ? 'hidden' : 'block'}`}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 18.5721C12 18.5721 16 14.5721 21 14.5721" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
                  <path d="M12 18.5721C12 18.5721 8 14.5721 3 14.5721" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
                  <path d="M12 5.42792C12 5.42792 16 9.42792 21 9.42792" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
                  <path d="M12 5.42792C12 5.42792 8 9.42792 3 9.42792" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
                </svg>
              </button>
              
              <input 
                className={`w-full rounded-full border border-transparent bg-transparent py-2 pl-4 pr-12 text-[var(--text-primary)] transition-all duration-300 focus:border-[var(--border-color)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 ${showInput ? 'opacity-100' : 'opacity-0'}`}
                placeholder="Or type your request..."
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              
              {!showInput && (
                <button 
                  onClick={() => setShowInput(true)}
                  className="absolute -right-12 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-color)] bg-white px-3 py-1.5 text-sm font-semibold text-[var(--text-secondary)] shadow-sm transition-opacity hover:bg-gray-50"
                >
                  Type
                </button>
              )}
            </div>
          </div>
          
          <p className="mt-6 text-sm text-[var(--text-secondary)] px-4">
            CraftConnect Assistant is powered by AI. 
            <a className="font-semibold text-[var(--primary-color)] underline hover:text-[var(--primary-hover-color)] ml-1" href="#">
              Learn more
            </a>
          </p>
        </div>
      </div>
    </main>
  );
};

export default VoiceInterface;
