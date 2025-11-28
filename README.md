# Painel Discord Bot Premium

Um painel completo para controlar um bot Discord com backend real em Node.js.

## 🚀 Características

- ✅ **Backend Real** - Conecta ao Discord de verdade usando `discord.js`
- ✅ **Validação de Credenciais** - Valida token e ID do servidor
- ✅ **Controle do Bot** - Iniciar, parar e reiniciar o bot
- ✅ **Dados Reais** - Busca membros, canais, cargos e usuários online
- ✅ **Console de Logs** - Acompanha tudo que o bot faz
- ✅ **Interface Moderna** - Dashboard profissional e responsivo

## 📋 Requisitos

- Node.js 16+ 
- npm ou yarn
- Um bot Discord criado no Discord Developer Portal
- Token do bot Discord
- ID do servidor Discord

## 🔧 Instalação

1. Clone ou baixe o projeto
2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm start
```

O servidor vai rodar em `http://localhost:3000`

## 📝 Como Usar

1. Acesse `http://localhost:3000`
2. Faça login (qualquer email/senha para teste)
3. Vá até a aba "Bot"
4. Insira seu **token do bot** e o **ID do servidor**
5. Clique em "Verificar Credenciais" ou "Iniciar Bot"
6. O bot vai conectar ao Discord de verdade!

## 🔐 Como Obter o Token e ID do Servidor

### Token do Bot
1. Vá para https://discord.com/developers/applications
2. Selecione seu bot
3. Vá em "Bot" → "TOKEN"
4. Clique em "Copy" para copiar o token

### ID do Servidor
1. Abra Discord
2. Clique com botão direito no servidor
3. Clique em "Copiar ID do Servidor"

## 📁 Estrutura do Projeto

```
discord-bot-panel/
├── index.html          # Frontend (painel de controle)
├── server.js           # Backend (API e controle do bot)
├── package.json        # Dependências
├── logo.png            # Logo do painel
└── README.md           # Este arquivo
```

## 🌐 Hospedagem

Para hospedar em produção, você pode usar:

- **Heroku** - Gratuito (com limitações)
- **Railway** - Pago mas confiável
- **Replit** - Gratuito e fácil
- **VPS** - DigitalOcean, Linode, etc.

### Exemplo com Railway

1. Faça push do projeto para GitHub
2. Crie uma conta em https://railway.app
3. Conecte seu repositório
4. Configure a variável de ambiente `NODE_ENV=production`
5. Deploy!

## 📡 API Endpoints

- `POST /api/bot/start` - Inicia o bot
- `POST /api/bot/stop` - Para o bot
- `POST /api/bot/restart` - Reinicia o bot
- `GET /api/bot/status` - Status do bot
- `GET /api/bot/server-info` - Informações do servidor
- `GET /api/bot/logs` - Logs do bot

## ⚠️ Notas Importantes

- O token do bot é sensível! Nunca compartilhe com ninguém
- O bot precisa estar no servidor Discord para funcionar
- O bot precisa ter permissões adequadas no servidor
- Em produção, use variáveis de ambiente para armazenar o token

## 🐛 Troubleshooting

### "Token inválido"
- Verifique se o token está correto
- Regenere o token se necessário

### "Servidor não encontrado"
- Verifique se o ID do servidor está correto
- Verifique se o bot está no servidor

### "Erro ao conectar"
- Verifique sua conexão com a internet
- Verifique se o Discord está acessível

## 📄 Licença

MIT

## 👨‍💻 Suporte

Para mais informações sobre discord.js, visite:
https://discord.js.org/

Para mais informações sobre Discord API, visite:
https://discord.com/developers/docs
