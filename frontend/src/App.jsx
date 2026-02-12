import React from 'react';
import { Routes, Route } from 'react-router-dom';
import About from '@pages/About';
import Export from '@pages/Export';
import Home from '@pages/Home';
import LayoutGeneration from '@pages/LayoutGeneration';
import Upload from '@pages/Upload';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/export" element={<Export />} />
        <Route path="/layoutgeneration" element={<LayoutGeneration />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </div>
  );
}

export default App;
