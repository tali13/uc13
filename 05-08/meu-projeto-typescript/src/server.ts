import express, { Application, Request,Response } from "express";

const app: Application = express();  // Tipando 'app' como 'Application'
//Define a porta 3000 para o servidor escutar
const PORT: number = 3000;  // Tipagem da porta como número

// Middleware para permitir que o Express interprete JSON
app.use(express.json());






app.get('/saudacao', (req: Request, res: Response): Response => {
  return res.send('Olá, jovem programador!');
});

// Middleware que trata requisições que não bateram em nenhuma rota definida
app.use((req: Request, res: Response): Response => {
  
  // Retorna uma resposta com status HTTP 404 (Não Encontrado)
  // E envia um JSON com a mensagem personalizada
  return res.status(404).json({ mensagem: 'Rota não encontrada!' });
});

//Esse middleware não chama next(). Isso é proposital.

//Ele é executado por último, quando nenhuma das rotas anteriores foi atendida. Detalhe: ele deve ser criado por último, depois de todas as rotas.

//Ou seja: se o Express chegar até aqui, é porque nenhuma rota válida foi encontrada para a URL solicitada → então ele retorna um erro 404.


// Iniciando o servidor
app.listen(PORT, (): void => {
  console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
});