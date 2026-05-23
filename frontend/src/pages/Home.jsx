import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/style.css';

const Home = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    const [saldoGeral, setSaldoGeral] = useState(0);
    
    // Novos estados para segurar os dados do gráfico
    const [graficoSeries, setGraficoSeries] = useState([]);
    const [graficoCategorias] = useState(['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']);

    // useEffect: Busca os dados e monta a lógica financeira e do gráfico
    useEffect(() => {
        const buscarDados = async () => {
            try {
                // 1. Busca os dados da API
                const responseReceitas = await fetch('http://localhost:8080/api/receitas');
                const receitas = await responseReceitas.json();
                
                const responseDespesas = await fetch('http://localhost:8080/api/despesas');
                const despesas = await responseDespesas.json();

                // 2. Calcula o Saldo Geral
                const totalReceitas = receitas.reduce((acc, item) => acc + item.valor, 0);
                const totalDespesas = despesas.reduce((acc, item) => acc + item.valor, 0);
                setSaldoGeral(totalReceitas - totalDespesas);

                // 3. Prepara os dados para o Gráfico (12 meses começando zerados)
                let arrayEntradas = new Array(12).fill(0);
                let arraySaidas = new Array(12).fill(0);

                // Agrupa as Receitas pelo Mês
                receitas.forEach(r => {
                    if (r.data) {
                        // Quebra "YYYY-MM-DD" -> Pega "MM" (posição 1) e converte para índice (0 a 11)
                        const mesIndex = parseInt(r.data.split('-')[1], 10) - 1;
                        arrayEntradas[mesIndex] += r.valor;
                    }
                });

                // Agrupa as Despesas pelo Mês
                despesas.forEach(d => {
                    if (d.data) {
                        const mesIndex = parseInt(d.data.split('-')[1], 10) - 1;
                        arraySaidas[mesIndex] += d.valor;
                    }
                });

                // 4. Atualiza o estado que o ApexCharts vai escutar
                setGraficoSeries([
                    { name: 'Entradas', data: arrayEntradas },
                    { name: 'Saídas', data: arraySaidas }
                ]);

            } catch (error) {
                console.error("Erro ao buscar dados para o Dashboard:", error);
            }
        };

        buscarDados();
    }, []);

    // useEffect: Desenha o gráfico apenas quando os dados estiverem prontos
    useEffect(() => {
        const chartEl = document.querySelector("#chartContainer");
        
        // Proteção para o React StrictMode: Limpa o contêiner para não duplicar gráficos
        if (chartEl) {
            chartEl.innerHTML = '';
        }

        // Só renderiza se a busca no banco (graficoSeries) já terminou
        if (chartEl && window.ApexCharts && graficoSeries.length > 0) {
            const options = {
                chart: { 
                    type: 'area', 
                    height: 300, 
                    background: 'transparent',
                    toolbar: { show: false }
                },
                series: graficoSeries,
                colors: ['#198754', '#dc3545'], 
                xaxis: { categories: graficoCategorias },
                stroke: { curve: 'smooth', width: 3 },
                dataLabels: { enabled: false }, // Desativado para manter o visual minimalista nos 12 meses
                tooltip: {
                    y: {
                        formatter: function (val) {
                            return "R$ " + val.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
                        }
                    }
                }
            };

            const chart = new window.ApexCharts(chartEl, options);
            chart.render();

            return () => {
                chart.destroy();
            };
        }
    }, [graficoSeries, graficoCategorias]); // Esse useEffect reage sempre que o gráfico muda

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <div className="d-flex">
            <Sidebar theme={theme} toggleTheme={toggleTheme} />
            
            <main className="flex-grow-1 p-4 main-content-responsive">
                <div className="mb-4 pb-2 border-bottom">
                    <h2 className="fw-bold text-body-emphasis">Dashboard</h2>
                    <p className="text-secondary small mb-0">Confira o resumo financeiro deste ano.</p>
                </div>
                
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card card-glass p-3 border-0 bg-body-tertiary shadow-sm">
                            <span className="text-secondary small">Saldo Geral</span>
                            <h3 className={`fw-bold mt-1 ${saldoGeral >= 0 ? 'text-success' : 'text-danger'}`}>
                                R$ {saldoGeral.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="card card-glass p-4 border-0" style={{ maxWidth: '800px' }}>
                    <h5 className="fw-bold mb-3 text-body-emphasis">Fluxo de Caixa (Anual)</h5>
                    <div id="chartContainer"></div>
                </div>
            </main>
        </div>
    );
};

export default Home;