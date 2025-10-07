# Acompanhamento Emocional - Bipolaridade Tipo 2

Aplicativo web para acompanhamento diário emocional, controle de medicações e insights personalizados baseados em IA para pessoas com bipolaridade tipo 2.

## 🧠 Funcionalidades

- **Registro Diário**: Avalie cognição, atividade e humor (escala 1-10)
- **Timeline de Eventos**: Registre momentos importantes da vida e tratamento
- **Controle de Medicações**: Gerencie medicações e horários com rastreamento de adesão
- **Insights com IA**: Análise personalizada baseada nos princípios do Dr. Renato Silva usando OpenAI

## 🚀 Tecnologias

- **Vite** - Build tool
- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **OpenAI API** - Geração de insights
- **React Query** - Gerenciamento de estado

## 📦 Instalação

```bash
# Clone o repositório
git clone <YOUR_GIT_URL>

# Entre na pasta do projeto
cd acompanhamento-emocional

# Instale as dependências
npm install

# Configure a API key da OpenAI
# Crie o arquivo .env.local e adicione:
# VITE_OPENAI_API_KEY=sua_chave_aqui

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:8080`

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build de produção
npm run lint     # Executa linter
```

## 🔐 Configuração da API

Para usar os insights com IA:

1. Crie uma conta em [OpenAI Platform](https://platform.openai.com)
2. Gere uma API key
3. Adicione no arquivo `.env.local`:
   ```
   VITE_OPENAI_API_KEY=sk-proj-...
   ```

## 📱 Deploy

Este projeto está pronto para deploy em plataformas como:
- **Vercel** (recomendado)
- **Netlify**
- **GitHub Pages**

Lembre-se de adicionar a variável de ambiente `VITE_OPENAI_API_KEY` nas configurações da plataforma.

## 🏥 Base de Conhecimento

Os insights gerados pela IA são baseados nos princípios clínicos do Dr. Renato Silva para tratamento de bipolaridade tipo 2, incluindo:
- Regularidade do sono
- Adesão medicamentosa
- Reconhecimento de sinais precoces
- Manejo de gatilhos
- Técnicas de estabilização

## ⚠️ Aviso Importante

Este aplicativo é uma ferramenta de apoio e **não substitui acompanhamento médico profissional**. Sempre consulte seu psiquiatra e psicólogo.
