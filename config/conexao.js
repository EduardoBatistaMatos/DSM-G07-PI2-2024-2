const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');

// Carrega .env sem dependência adicional. Variáveis já definidas no ambiente têm prioridade.
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const linha of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const item = linha.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!item || item[1] in process.env) continue;
    process.env[item[1]] = item[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const conexao = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'autofeed',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
});

module.exports = conexao;
