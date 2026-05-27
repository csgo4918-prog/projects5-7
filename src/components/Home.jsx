import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="section-box">
      <h2>Главная страница</h2>
      <p>Добро пожаловать в приложение!</p>
      <div className="nav-links">
        <Link to="/search" className="btn blue-btn">Перейти к поиску</Link>
      </div>
    </div>
  );
}

export default Home;