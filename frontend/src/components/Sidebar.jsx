import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';
import './sidebar.css';

const Sidebar = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        console.log("Encerrando sessão...");
        navigate('/');
    };

    return (
        <>
            {/* 1. BARRA DE TOPO (Só o CSS controla quando ela aparece) */}
            <header className="mobile-header">
                <div className="d-flex align-items-center gap-2">
                    <img src={logo} alt="Logo" style={{ height: '30px' }} />
                    <span className="fw-bold text-body-emphasis small">Meu Bolso!</span>
                </div>
                <button 
                    onClick={() => setIsOpen(!isOpen)} 
                    className="btn text-body-emphasis border-0 fs-4 py-0"
                >
                    <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                </button>
            </header>

            {/* 2. SOMBRA DE FUNDO NO MOBILE */}
            <div 
                className={`sidebar-overlay ${isOpen ? 'active' : ''}`} 
                onClick={() => setIsOpen(false)}
            ></div>

            {/* 3. MENU LATERAL */}
            <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-logo justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                        <img src={logo} alt="Meu Bolso Logo" style={{ height: '35px' }} />
                        <h4 className="fw-bold mb-0 text-body-emphasis">Meu Bolso!</h4>
                    </div>
                </div>

                <ul className="sidebar-menu">
                    <li>
                        <NavLink to="/home" className="sidebar-link" onClick={() => setIsOpen(false)}>
                            <i className="fa-solid fa-chart-pie"></i>
                            <span>Dashboard</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/receitas" className="sidebar-link" onClick={() => setIsOpen(false)}>
                            <i className="fa-solid fa-wallet"></i>
                            <span>Receitas</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/despesas" className="sidebar-link" onClick={() => setIsOpen(false)}>
                            <i className="fa-solid fa-money-bill-transfer"></i>
                            <span>Despesas</span>
                        </NavLink>
                    </li>
                </ul>

                <div className="sidebar-footer">
                    <button 
                        onClick={toggleTheme} 
                        className="btn btn-outline-secondary w-100 text-start d-flex align-items-center gap-2 border-0"
                    >
                        <i className={theme === 'dark' ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
                        <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
                    </button>
                    
                    <button 
                        onClick={handleLogout} 
                        className="btn btn-outline-danger w-100 text-start d-flex align-items-center gap-2 border-0"
                    >
                        <i className="fa-solid fa-right-from-bracket"></i>
                        <span>Sair</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;