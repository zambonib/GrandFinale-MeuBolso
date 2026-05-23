import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/style.css';

const Home = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        // Garante que o elemento existe no DOM do React antes do ApexCharts desenhar
        const chartEl = document.querySelector("#chartContainer");
        
        if (chartEl && window.ApexCharts) {
            const options = {
                chart: { 
                    type: 'area', 
                    height: 300, 
                    background: 'transparent',
                    toolbar: { show: false }
                },
                series: [
                    { name: 'Entradas', data: [1500, 3000, 2500, 4000] },
                    { name: 'Saídas', data: [1000, 1500, 1200, 2200] }
                ],
                colors: ['#198754', '#dc3545'], // Cores padrões do Bootstrap
                xaxis: { categories: ['Jan', 'Fev', 'Mar', 'Abr'] },
                stroke: { curve: 'smooth', width: 3 }
            };

            const chart = new window.ApexCharts(chartEl, options);
            chart.render();

            // Evita duplicação de gráficos ao navegar entre telas
            return () => {
                chart.destroy();
            };
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <div className="d-flex">
            {/* Menu Lateral Responsivo */}
            <Sidebar theme={theme} toggleTheme={toggleTheme} />
            
            {/* Área de Conteúdo Principal */}
            <main className="flex-grow-1 p-4 main-content-responsive">
                <div className="mb-4 pb-2 border-bottom">
                    <h2 className="fw-bold text-body-emphasis">Dashboard</h2>
                    <p className="text-secondary small mb-0">Confira o resumo financeiro deste mês.</p>
                </div>
                
                {/* Cards de Resumo */}
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card card-glass p-3 border-0 bg-body-tertiary shadow-sm">
                            <span className="text-secondary small">Saldo Geral</span>
                            <h3 className="fw-bold text-success mt-1">R$ 5.250,00</h3>
                        </div>
                    </div>
                </div>

                {/* Container do Gráfico */}
                <div className="card card-glass p-4 border-0" style={{ maxWidth: '800px' }}>
                    <h5 className="fw-bold mb-3 text-body-emphasis">Fluxo de Caixa</h5>
                    <div id="chartContainer"></div>
                </div>
            </main>
        </div>
    );
};

export default Home;