import React, { useState } from 'react';
import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faInfoCircle,
  faEnvelope,
  faCog,
  faBars,
  faMoon,
  faSun,
} from '@fortawesome/free-solid-svg-icons';

function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'Home':
        return <p className="fade-in">Bem-vindo à página inicial!</p>;
      case 'Sobre':
        return <p className="fade-in">Sobre nós: somos incríveis 😎</p>;
      case 'Contato':
        return <p className="fade-in">Entre em contato conosco!</p>;
      case 'Configurações':
        return <p className="fade-in">Configurações da aplicação.</p>;
      default:
        return <p className="fade-in">Selecione uma opção.</p>;
    }
  };

  return (
    <div className={`app-layout ${darkMode ? 'dark' : 'light'}`}>
      <nav className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="top-controls">
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <FontAwesomeIcon icon={faBars} />
          </button>
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
          </button>
        </div>
        <button onClick={() => setActiveSection('Home')}>
          <FontAwesomeIcon icon={faHome} /> {sidebarOpen && 'Home'}
        </button>
        <button onClick={() => setActiveSection('Sobre')}>
          <FontAwesomeIcon icon={faInfoCircle} /> {sidebarOpen && 'Sobre'}
        </button>
        <button onClick={() => setActiveSection('Contato')}>
          <FontAwesomeIcon icon={faEnvelope} /> {sidebarOpen && 'Contato'}
        </button>
        <button onClick={() => setActiveSection('Configurações')}>
          <FontAwesomeIcon icon={faCog} /> {sidebarOpen && 'Configurações'}
        </button>
      </nav>
      <main className="content">
        <h1 className="fade-in">{activeSection}</h1>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;