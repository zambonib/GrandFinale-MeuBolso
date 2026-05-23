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

    const handleCadastro = async (e) => {
        e.preventDefault();
        
        // Formata o valor substituindo vírgula por ponto (caso você digite 100,50)
        const valorFormatado = parseFloat(valor.replace(',', '.'));

        // Monta o JSON (payload) exatamente como o Spring Boot espera
        const novaReceita = {
            descricao: descricao,
            valor: valorFormatado,
            data: data,
            // ATENÇÃO: Enviando o Usuário de ID 1 para satisfazer a Chave Estrangeira (FK)
            usuario: {
                id: 1
            }
        };

        try {
            const response = await fetch('http://localhost:8080/api/receitas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(novaReceita),
            });

            if (response.ok) {
                alert("🎉 Sucesso! Receita salva direto no Oracle da FIAP!");
                // Reseta os campos da tela
                setDescricao('');
                setValor('');
                setData('');
            } else {
                alert("Erro ao salvar. Verifique o console do navegador.");
                console.error("Erro do backend:", await response.text());
            }
        } catch (error) {
            console.error("Erro de conexão:", error);
            alert("Erro de rede. O Spring Boot está rodando?");
        }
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