// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BusinessInsights from './pages/BusinessInsights';
import ActionSteps from './pages/ActionSteps';
import './App.css';

function App() {
  return (
    <Router>
      <div className="bg-[var(--background-color)] min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/insights" element={<BusinessInsights />} />
          <Route path="/action-steps" element={<ActionSteps />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
