import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

const Home = lazy(() => import('./components/Home'));
const SearchPage = lazy(() => import('./components/SearchPage'));

function App() {
  return (
    <BrowserRouter>
      <div className="main-container">
        <Suspense fallback={<div className="loading-text">Секунду, загружаюсь...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;