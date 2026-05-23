import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importações
import Login from './pages/login'; 
import Home from './pages/Home';
import Receitas from './pages/Receitas'; // Nova importação oficial
import Despesas from './pages/Despesas'; // Nova importação oficial

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/receitas" element={<Receitas />} />
        <Route path="/despesas" element={<Despesas />} />
        <Route path="*" element={<div className="p-5"><h1>Página não encontrada (404)</h1></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;