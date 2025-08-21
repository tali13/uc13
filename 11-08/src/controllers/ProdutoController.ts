import { Request, Response } from "express"
import { Produto, produtos } from "../models/Produto"

export class ProdutoController{
createProduto(req:Request, res:Response):Response{
const{id, nome , quantidade} = req .body;

if(!id || nome ! || quantidade){
    return res.status(400).json({mensagem:"id , nome e quantidade tem q ser imformados"})
}


const produto = new Produto (id ,  nome , quantidade);
produtos.push(produto);

return res.status(201).json({mansagem:"foi criado o produto", Produto: produto});
}

listAllProduto (req:Request , res:Response):Response{
    return res.status(200).json({produto:produtos})
}


updateProduto(req: Request, res: Response): Response {
    const id: number = Number(req.params.id);
    const { nome, quantidade } = req.body;

    if (!nome || !quantidade) {
        return res.status(400).json({ mensagem: "Nome e quantidade são obrigatórios!" })
    }

    let usuario = produtos.find(user => user.id === id);

    if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado!" })

    usuario.nome = nome;
    usuario.quantidade = quantidade;

    return res.status(200).json({ mensagem: "Usuário atualizado com sucesso!", usuario_atualizado: produtos })
}

deleteUser(req: Request, res: Response): Response {
    const id: number = Number(req.params.id);

    let index = produtos.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Usuário não encontrado" })
    }

    produtos.splice(index, 1);
    return res.status(204).send();
}









}