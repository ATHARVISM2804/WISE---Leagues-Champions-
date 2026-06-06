import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Competitions from './pages/Competitions.jsx';
import Leagues from './pages/Leagues.jsx';
import Stadiums from './pages/Stadiums.jsx';
import Tickets from './pages/Tickets.jsx';
import Training from './pages/Training.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/leagues" element={<Leagues />} />
        <Route path="/stadiums" element={<Stadiums />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/training" element={<Training />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
