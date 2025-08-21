import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { Categoria } from '../models/Categoria';
import { Produto } from '../models/Produto';

export class ProdutoController {

private categoriaRepository = AppDataSource.getRepository(Categoria);
private ProdutoRepository = AppDataSource.getRepository(Produto);
async list(req:Request , res:Response){

     const produtos = await this.categoriaRepository.find({ relations: ['produtos'] });//find e praticamente um select

        
        return res.json(produtos);
    }

async create (req: Request, res:Response){
    const{name , price , categoriaId} = req.body;
    const categoria = await this.categoriaRepository.findOneBy({id:categoriaId});

if(!categoria) return res.status(404).json({menssage:'produto not foud '});

const produto = this.ProdutoRepository.create({name,price,categoria});
await this.ProdutoRepository.save(produto);
return res.status(201).json(produto);



}



}