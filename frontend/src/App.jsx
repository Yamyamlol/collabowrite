import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './pages/HomePage';
import DocPage from './pages/DocPage';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/doc/:id" element={<DocPage />} />
    </Routes>
  );
}

export default App
