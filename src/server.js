const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database.js');
const authRoutes = require('./routes/authRoutes.js');

const app = express();

app.use(express.json());
app.use(cors());

// Rotas da API
app.use('/api', authRoutes);

// Sincronizar banco de dados e iniciar o servidor
const PORT = 5000;

sequelize.sync()
  .then(() => {
    console.log('Banco de dados conectado e sincronizado.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch(err => console.error('Erro ao conectar ao banco de dados:', err));