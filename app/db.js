// Arquivo de conexao com o banco
const mysql = require( "mysql2" );

require("dotenv").config();

// costatnte que armazena a conexao com o banco
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME

});

// Exporta a conexao
module.exports = db; 