import { pessoa } from "./Pessoa"

//variaveis
let nome:string = "tali"
let idade: number = 18
let estudante: boolean = true 


//Arrays

let listaDeCompras:string[]=["batata","arroz","feijão"]
let notas:Array<number> = [10 , 8 ,500 , 0.6]


//obj

let professor:{nome:string , idade:number , disciplina:string[]} = {

    nome:"talita",
    idade:18,
    disciplina:["uc1","uc2","uc3","uc4","..."]


}

//funcioes

function mensagem():void{
    console.log("oi viado")
}

function frase(nome:string):string{
    return `ola ${nome}, como vai vc?`
}

function fraseOp(nome?:string):void{
    console.log("ola"+ nome || "mundo")
}

fraseOp("talita")

function calcularValor(valor:number, desconto:number = 5):void{
    console.log(valor - desconto)
}
calcularValor(100)
calcularValor(100,10)




const fulano:pessoa = new pessoa ("talita",18)
console.log(fulano.getage())