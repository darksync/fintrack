# FinTrack — Controle Financeiro Pessoal

App web de controle financeiro com registro de receitas e gastos, dashboard mensal, gráfico por categoria e resumo inteligente.

**Stack:** React 19 + Vite 8 · Firebase Auth + Firestore · Tailwind CSS v4 · Recharts

---

## Funcionalidades

- Login com Google (Firebase Auth)
- Registro de receitas e gastos com categoria, descrição e data
- Categorias personalizáveis (cria as suas próprias)
- Dashboard mensal com total de receitas, gastos e saldo
- Frase de resumo: *"Você ganhou R$X. Sobram R$Y ✓"*
- Gráfico de rosca por categoria de gasto
- Navegação entre meses
- Funciona no celular (responsivo)

---

## Setup local

**1. Clone e instale as dependências**
```bash
git clone <repo-url>
cd fintrack
npm install
```

**2. Configure o Firebase**

Crie um projeto no [Firebase Console](https://console.firebase.google.com/), ative **Authentication (Google)** e **Firestore Database**.

Copie o arquivo de exemplo e preencha com as credenciais do seu projeto:
```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=sua_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_projeto
VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
```

**3. Rode localmente**
```bash
npm run dev
```

Acesse `http://localhost:5173`

---

## Deploy (Firebase Hosting)

```bash
npm run build
firebase deploy
```

---

## Estrutura do projeto

```
src/
  firebase.js          # Configuração do Firebase
  hooks/
    useAuth.js         # Autenticação Google
    useCategories.js   # CRUD de categorias no Firestore
    useTransactions.js # CRUD de transações no Firestore
  utils/
    currency.js        # Formatação BRL
    dates.js           # Helpers de data/mês
    summary.js         # Cálculo de receitas/gastos/saldo
    insight.js         # Frase de resumo mensal
  components/          # Componentes visuais
  pages/
    Dashboard.jsx      # Página principal
```
