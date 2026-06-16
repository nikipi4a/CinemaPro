import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Movies from './pages/Movies';
import Cinemas from './pages/Cinemas';
import CinemaDetails from './pages/CinemaDetails'; 
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import SeatSelection from './pages/SeatSelection';
import Tickets from './pages/Tickets';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
      <Navbar />
      
      <main className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          
          {}
          <Route path="/cinemas" element={<Cinemas />} />
          <Route path="/cinema/:id" element={<CinemaDetails />} /> {}
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:showtimeId" element={<SeatSelection />} />
          <Route path="/tickets" element={<Tickets />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;