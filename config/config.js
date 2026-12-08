require('dotenv').config();

const development = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT
};

const production = {
  use_env_variable: 'POSTGRES_URL', // Ini akan diisi dari Environment Variables Vercel
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // Wajib untuk Supabase
    }
  }
};

module.exports = {
  development,
  production
};