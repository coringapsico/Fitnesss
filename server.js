import express from 'express';
import cors from 'cors';
import { Client, GatewayIntentBits } from 'discord.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Estado do bot
let botInstance = null;
let botConfig = {
  token: null,
  guildId: null,
  isRunning: false,
  logs: []
};

// Função para adicionar log
function addLog(message) {
  const time = new Date().toLocaleTimeString('pt-BR');
  const logEntry = `[${time}] ${message}`;
  botConfig.logs.push(logEntry);
  if (botConfig.logs.length > 100) botConfig.logs.shift();
  console.log(logEntry);
}

// Função para criar e iniciar o bot
async function startBot(token, guildId) {
  try {
    addLog('▶️ Iniciando bot...');

    // Validar token
    if (!token || token.length < 20) {
      addLog('❌ Token inválido!');
      throw new Error('Token inválido');
    }

    if (!guildId || guildId.length < 15) {
      addLog('❌ ID do servidor inválido!');
      throw new Error('ID do servidor inválido');
    }

    // Se já existe um bot rodando, parar ele primeiro
    if (botInstance) {
      await botInstance.destroy();
      botInstance = null;
    }

    // Criar nova instância do bot
    botInstance = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
      ]
    });

    // Evento: Bot conectado
    botInstance.on('ready', () => {
      addLog('✓ Bot conectado ao Discord!');
      addLog('🟢 Status: Online');
      botConfig.isRunning = true;

      // Buscar informações do servidor
      const guild = botInstance.guilds.cache.get(guildId);
      if (guild) {
        addLog(`✓ Servidor encontrado: ${guild.name}`);
        addLog(`✓ Membros do servidor: ${guild.memberCount}`);
        addLog(`✓ Canais: ${guild.channels.cache.size}`);
        addLog(`✓ Cargos: ${guild.roles.cache.size}`);
        addLog(`✓ Buscando usuários online...`);
        
        // Contar usuários online
        guild.members.fetch().then(members => {
          const online = members.filter(m => m.presence?.status === 'online').size;
          addLog(`✓ Usuários online: ${online}`);
          addLog(`🟢 Bot sincronizado com o servidor!`);
        }).catch(err => {
          addLog(`⚠️ Erro ao buscar membros: ${err.message}`);
        });
      } else {
        addLog(`❌ Servidor com ID ${guildId} não encontrado!`);
        addLog('⚠️ Verifique se o bot está no servidor e se o ID está correto');
      }
    });

    // Evento: Mensagem recebida
    botInstance.on('messageCreate', (message) => {
      if (message.author.bot) return;
      addLog(`💬 Mensagem de ${message.author.username}: ${message.content}`);
    });

    // Evento: Erro
    botInstance.on('error', (error) => {
      addLog(`❌ Erro do bot: ${error.message}`);
    });

    // Evento: Desconexão
    botInstance.on('disconnect', () => {
      addLog('🔴 Bot desconectado');
      botConfig.isRunning = false;
    });

    // Login no Discord
    addLog('🔐 Verificando credenciais...');
    addLog('🔍 Conectando ao servidor Discord...');
    
    await botInstance.login(token);
    botConfig.token = token;
    botConfig.guildId = guildId;

    return { success: true, message: 'Bot iniciado com sucesso' };
  } catch (error) {
    addLog(`❌ Erro ao iniciar bot: ${error.message}`);
    botConfig.isRunning = false;
    if (botInstance) {
      await botInstance.destroy();
      botInstance = null;
    }
    throw error;
  }
}

// Função para parar o bot
async function stopBot() {
  try {
    addLog('⏹️ Parando bot...');
    if (botInstance) {
      await botInstance.destroy();
      botInstance = null;
      botConfig.isRunning = false;
      addLog('✓ Bot parado!');
      addLog('🔴 Status: Offline');
      return { success: true, message: 'Bot parado com sucesso' };
    }
    addLog('⚠️ Nenhum bot rodando');
    return { success: false, message: 'Nenhum bot rodando' };
  } catch (error) {
    addLog(`❌ Erro ao parar bot: ${error.message}`);
    throw error;
  }
}

// Função para reiniciar o bot
async function restartBot() {
  try {
    addLog('🔄 Reiniciando bot...');
    if (botInstance) {
      await botInstance.destroy();
      botInstance = null;
    }
    
    if (botConfig.token && botConfig.guildId) {
      await startBot(botConfig.token, botConfig.guildId);
      addLog('✓ Bot reiniciado!');
      return { success: true, message: 'Bot reiniciado com sucesso' };
    }
    addLog('❌ Credenciais não configuradas');
    return { success: false, message: 'Credenciais não configuradas' };
  } catch (error) {
    addLog(`❌ Erro ao reiniciar bot: ${error.message}`);
    throw error;
  }
}

// ===== ROTAS DA API =====

// Rota para iniciar o bot
app.post('/api/bot/start', async (req, res) => {
  try {
    const { token, guildId } = req.body;

    if (!token || !guildId) {
      return res.status(400).json({
        success: false,
        message: 'Token e ID do servidor são obrigatórios'
      });
    }

    const result = await startBot(token, guildId);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Rota para parar o bot
app.post('/api/bot/stop', async (req, res) => {
  try {
    const result = await stopBot();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Rota para reiniciar o bot
app.post('/api/bot/restart', async (req, res) => {
  try {
    const result = await restartBot();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Rota para obter status do bot
app.get('/api/bot/status', (req, res) => {
  res.json({
    isRunning: botConfig.isRunning,
    token: botConfig.token ? '***' : null,
    guildId: botConfig.guildId,
    logs: botConfig.logs
  });
});

// Rota para obter informações do servidor
app.get('/api/bot/server-info', async (req, res) => {
  try {
    if (!botInstance || !botConfig.guildId) {
      return res.status(400).json({
        success: false,
        message: 'Bot não está conectado'
      });
    }

    const guild = botInstance.guilds.cache.get(botConfig.guildId);
    if (!guild) {
      return res.status(404).json({
        success: false,
        message: 'Servidor não encontrado'
      });
    }

    const members = await guild.members.fetch();
    const online = members.filter(m => m.presence?.status === 'online').size;

    res.json({
      success: true,
      data: {
        name: guild.name,
        members: guild.memberCount,
        channels: guild.channels.cache.size,
        roles: guild.roles.cache.size,
        online: online,
        owner: guild.ownerId,
        createdAt: guild.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Rota para obter logs
app.get('/api/bot/logs', (req, res) => {
  res.json({
    logs: botConfig.logs
  });
});

// Servir o arquivo index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📡 API disponível em http://localhost:${PORT}/api`);
  addLog('🚀 Servidor iniciado');
});
