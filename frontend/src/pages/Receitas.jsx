import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import InputCustomizado from '../components/InputCustomizado';
import '../styles/style.css';

const Receitas = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    
    // Estados do formulário de receita mapeados para o futuro Java Backend
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [data, setData] = useState('');

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const handleCadastro = (e) => {
        e.preventDefault();
        console.log("Pronto para o Spring Boot - Receita:", { descricao, valor, data });
        
        // Reseta os campos após o envio simulado
        setDescricao('');
        setValor('');
        setData('');
    };

    return (
        <div className="d-flex">
            {/* Menu Lateral Responsivo */}
            <Sidebar theme={theme} toggleTheme={toggleTheme} />

            {/* Área de Conteúdo Principal */}
            <main className="flex-grow-1 p-4 main-content-responsive">
                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                    <div>
                        <h2 className="fw-bold text-body-emphasis">Receitas</h2>
                        <p className="text-secondary small mb-0">Gerencie e cadastre suas entradas financeiras.</p>
                    </div>
                </div>

                {/* Formulário de Cadastro */}
                <div className="card card-glass p-4 border-0" style={{ maxWidth: '600px' }}>
                    <h5 className="fw-bold mb-3 text-success">
                        <i className="fa-solid fa-circle-plus me-2"></i>Nova Receita
                    </h5>
                    
                    <form onSubmit={handleCadastro}>
                        <InputCustomizado 
                            label="Descrição da Receita" 
                            type="text" 
                            value={descricao} 
                            onChange={(e) => setDescricao(e.target.value)}
                            placeholder="Ex: Salário, Freelance..."
                        />

                        <InputCustomizado 
                            label="Valor (R$)" 
                            type="text" 
                            value={valor} 
                            onChange={(e) => setValor(e.target.value)}
                            placeholder="0,00"
                        />

                        <InputCustomizado 
                            label="Data do Recebimento" 
                            type="date" 
                            value={data} 
                            onChange={(e) => setData(e.target.value)}
                            placeholder=""
                        />

                        <button type="submit" className="btn btn-success px-4 py-2 rounded-pill fw-bold shadow-sm mt-2">
                            Salvar Receita
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Receitas;