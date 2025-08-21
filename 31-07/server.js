// Importa o módulo Express, que é um framework para criar servidores web em Node.js
const express = require('express');

// Importa o módulo mysql2, que permite conectar e interagir com bancos de dados MySQL
const mysql = require('mysql2');

// Importa o body-parser, usado para interpretar (parsear) o corpo das requisições HTTP em JSON
const bodyParser = require('body-parser');

// Cria uma instância do aplicativo Express
const app = express();

// Configura o middleware do body-parser para interpretar requisições com JSON
app.use(bodyParser.json());

// Cria uma conexão com o banco de dados MySQL, passando as credenciais e o nome do banco
const connection = mysql.createConnection({
    host: 'localhost',    // Endereço do servidor MySQL (local neste caso)
    port: 3306,           // Porta padrão do MySQL
    user: 'root',         // Nome de usuário do MySQL
    password: 'root',     // Senha do MySQL
    database: 'meu_backend' // Nome do banco de dados que será usado
});

// Tenta se conectar ao banco de dados, e exibe erro ou sucesso no console
connection.connect(error => {
    if (error) {
        // Caso ocorra um erro na conexão, exibe a mensagem de erro no console
        console.error('Erro ao conectar ao banco de dados: ' + error.stack);
        return;
    }
    // Se a conexão for bem-sucedida, mostra o ID da conexão ativa
    console.log('Conectado ao banco de dados com ID ' + connection.threadId);
});

//Rotas------>

// Define uma rota POST no endpoint '/usuarios'
app.post('/usuarios', (req, res) => {
    // Extrai os dados nome, email e senha do corpo da requisição (body)
    const { nome, email, senha } = req.body;
  
    // Define o comando SQL para inserir um novo registro na tabela 'usuarios'
    // Os pontos de interrogação (?) serão substituídos pelos valores passados no array
    const sql = 'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)';
  
    // Executa o comando SQL, passando os dados recebidos
    connection.query(sql, [nome, email, senha], (error) => {
      // Se ocorrer um erro ao inserir os dados, retorna status 500 (erro interno)
      if (error) return res.status(500).send('Erro ao adicionar usuário.' + error.message);
  
      // Se a inserção for bem-sucedida, retorna status 201 (criado com sucesso)
      res.status(201).send('Usuário adicionado com sucesso.');
    });
  });



// Define uma rota GET no endpoint '/usuarios'
app.get('/usuarios', (req, res) => {
  
    // Executa a query SQL para selecionar todos os registros da tabela 'usuarios'
    connection.query('SELECT * FROM usuarios', (error, results) => {
  
      // Se ocorrer um erro durante a consulta, retorna status 500 (erro interno)
      if (error) return res.status(500).send('Erro ao obter usuários.');
  
      // Se a consulta for bem-sucedida, retorna os resultados em formato JSON
      res.json(results);
    });
  });
  

  
// Define uma rota GET para '/usuarios/:id', onde ':id' é um valor dinâmico passado na URL
app.get('/usuarios/:id', (req, res) => {
    // Extrai o parâmetro 'id' da URL
    const { id } = req.params;
  
    // Executa uma query SQL para buscar o usuário com o id especificado
    connection.query('SELECT * FROM usuarios WHERE id = ?', [id], (error, results) => {
      // Se ocorrer erro na consulta, retorna status 500 (erro interno do servidor)
      if (error) return res.status(500).send('Erro ao obter usuário.' + error.message);
  
      // Retorna o primeiro (e único) resultado da consulta como JSON
      res.json(results);
    });
  });
  

  app.put('/usuarios/:id', (red, res)=>{

    

  })


  
// Define a porta em que o servidor irá escutar requisições HTTP
const PORT = 3000;

// Inicia o servidor Express, que começa a "escutar" a porta definida
app.listen(PORT, () => {
  // Quando o servidor estiver rodando com sucesso, exibe essa mensagem no console
  console.log(`Servidor rodando na porta ${PORT}`);
});
