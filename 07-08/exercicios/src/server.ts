import express, { Application, NextFunction, Request,Response, request } from "express";

const app: Application = express();  // Tipando 'app' como 'Application'
//Define a porta 3000 para o servidor escutar
const PORT: number = 3000;  // Tipagem da porta como número

// Middleware para permitir que o Express interprete JSON
app.use(express.json());
// Importação dos tipos do Express (supondo que você já importou em outro lugar)
// import express, { Request, Response, NextFunction } from 'express';

//NextFunction é o tipo da função next(). Se você não chamar next(), a requisição fica presa no middleware e não chega na rota final
// Middleware personalizado para registrar o horário da requisição
const requestTime = (req: Request, res: Response, next: NextFunction) => {
    
    // Cria um objeto de data com o momento atual
    const hora = new Date();

   // Converte a data para uma string no formato ISO, tipo: "2025-08-07T18:12:34.567Z"

    const hora2 = hora.toISOString();

    // Exibe no console o horário da requisição
    console.log(`Requisição recebida: ${hora2}`);

    // Chama o próximo middleware ou rota
    next();
};

// Usa o middleware 'requestTime' para todas as rotas da aplicação
app.use(requestTime);


// Rota GET /sobre
app.get('/sobre', (req: Request, res: Response): Response => {
    // Envia um texto como resposta
    return res.send('Oi, meu nome é Talita, eu tenho 18 anos e eu gosto de ler e desenhar.');
});




// 🔹 POST - Rota para criar um novo comentário
app.post('/comentarios', (req: Request, res: Response): Response => {
    
    // Extrai o campo "texto" do corpo da requisição
    const { texto } = req.body;

    // Verifica se o texto foi enviado; se não, retorna erro 400
    if (!texto) return res.status(400).json({ mensagem: 'Nome é obrigatório!' });

    // Retorna resposta de sucesso (201) com mensagem personalizada
    return res.status(201).json({ mensagem: `Usuário ${texto} criado com sucesso!` });
});


// 🔹 DELETE - Rota para deletar um comentário pelo ID
app.delete('/comentarios/:id', (req: Request, res: Response): Response => {
    
    // Extrai o ID dos parâmetros da URL
    const { id } = req.params;

    // Verifica se o ID foi enviado; se não, retorna erro 400
    if (!id) return res.status(400).json({ mensagem: 'id não enviado' });

    // Retorna resposta 204 (sem conteúdo) indicando sucesso na exclusão
    return res.status(204).send();
});



// Inicia o servidor e escuta na porta definida
app.listen(PORT, (): void => {
    // Mensagem exibida no terminal quando o servidor estiver rodando
    console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
});
