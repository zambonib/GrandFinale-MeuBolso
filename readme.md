# Meu Bolso! - Fintech
RM567973 - Bruno
RM567059 - Cleuber
RM567763 - Fernando
RM567306 - Nathan

## 📋 Descrição do Projeto
O **Meu Bolso!** é uma solução completa de gerenciamento financeiro desenvolvida como projeto para a FIAP. A aplicação é composta por um ecossistema full-stack, integrando uma interface interativa em ReactJS a uma API robusta em Java com Spring Boot, utilizando o banco de dados institucional Oracle.

O sistema realiza o gerenciamento ponta a ponta (CRUD completo) de 3 entidades fundamentais:
1. **Usuários** (Autenticação)
2. **Receitas** (Entradas financeiras)
3. **Despesas** (Saídas financeiras)

---

## 🔑 Dados de Autenticação para Teste
Para avaliar a navegação da Single Page Application (SPA), utilize as credenciais de teste configuradas abaixo:

* **E-mail / Login:** `admin@meubolso.com.br`
* **Senha:** `admin@123`

---

## 🛠️ Tecnologias Utilizadas
* **Frontend:** ReactJS, Vite, Bootstrap 5, FontAwesome, React Router DOM.
* **Backend:** Java, Spring Boot (Spring Web, Spring Data JPA).
* **Banco de Dados:** Oracle SQL (Instância FIAP).

---

## 🚀 Instruções de Inicialização

### Pró-requisitos
Certifique-se de possuir instalado em sua máquina:
* [Node.js](https://nodejs.org/) (Versão 18 ou superior)
* [Java JDK](https://www.oracle.com/java/technologies/downloads/) (Versão 17 ou superior)
* [Maven](https://maven.apache.org/)

---

### 1. Inicialização do Backend (Java / Spring Boot)

1. Abra o terminal e navegue até a pasta do backend:
2. Instale as dependências do Maven e compile o projeto:
    mvn clean install
3. Execute a aplicação Spring Boot:
    mvn spring-boot:run

### 2. Inicialização do Frontend (ReactJS + Vite)

1. Abra um novo terminal e navegue até a pasta do frontend:
2. Instale as dependências necessárias do ecossistema Node:
    npm install
3. Inicie o servidor de desenvolvimento local do Vite:
    npm run dev
4. O navegador abrirá automaticamente. Caso não abra, acesse o endereço indicado no terminal, geralmente:
    http://localhost:5173
