import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputCustomizado from "../components/InputCustomizado";
import logo from '../assets/logo.svg';

// Importação das folhas de estilo
import '../styles/style.css'; 
import './login.css'; 

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    const navigate = useNavigate();

    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Autenticando:", email, password);
        navigate('/home'); 
    };

    return (
        <div className="login-page-container">
            {/* Elementos visuais de fundo */}
            <div className="shape-blob blob-1"></div>
            <div className="shape-blob blob-2"></div>

            {/* Alternador de Tema */}
            <button 
                id="theme-toggle-login"
                onClick={toggleTheme}
                className="btn btn-sm btn-outline-secondary position-absolute top-0 end-0 m-4 rounded-circle bg-body-tertiary border-0 shadow-sm"
            >
                <i className={theme === 'dark' ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
            </button>

            {/* Caixa Centralizada com Glassmorphism */}
            <div className="card card-glass-login p-4 border-0">
                <div className="card-body">
                    
                    <div className="text-center mb-4">
                        <img 
                            src={logo} 
                            alt="Logo" 
                            style={{ height: '50px', marginBottom: '15px' }} 
                        />
                        <h2 className="fw-bold text-body-emphasis">Meu Bolso!</h2>
                        <p className="text-secondary small">Insira seus dados para acessar a essa nova experiência.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <InputCustomizado 
                            label="E-mail" 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nome@exemplo.com"
                        />

                        {/* Input de Senha com o Olho interativo */}
                        <div className="input-group mb-3">
                            <div className="form-floating flex-grow-1">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    className="form-control bg-transparent" 
                                    placeholder="Senha" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required 
                                />
                                <label className="text-secondary">Senha</label>
                            </div>
                            <span 
                                className="input-group-text bg-transparent border-start-0 text-secondary" 
                                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </span>
                        </div>

                        {/* Links adicionais */}
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="rememberMe" />
                                <label className="form-check-label text-secondary small" htmlFor="rememberMe">
                                    Lembrar-me
                                </label>
                            </div>
                            <Link to="/esqueceu-senha" className="text-primary text-decoration-none small fw-bold">
                                Esqueceu a senha?
                            </Link>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-bold shadow-sm mb-3">
                            Entrar
                        </button>

                        <div className="text-center">
                            <p className="text-secondary small mb-1">Não tem uma conta?</p>
                            <Link to="/criar-conta" className="text-primary fw-bold text-decoration-none">
                                Criar conta grátis
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;