import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import AnalysisPage from './components/AnalysisPage';
import ChartsPage from './components/ChartsPage';
import UploadPage from './components/UploadPage';
import Navbar from './components/Navbar';
import { Toaster } from './components/ui/toaster';

function App() {
  const [financialData, setFinancialData] = useState(null);

  return (
    <div className="App" dir="rtl">
      <BrowserRouter>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/upload" element={<UploadPage setFinancialData={setFinancialData} />} />
            <Route path="/analysis" element={<AnalysisPage financialData={financialData} />} />
            <Route path="/charts" element={<ChartsPage financialData={financialData} />} />
          </Routes>
        </div>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;