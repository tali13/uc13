"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Pessoa_1 = require("./Pessoa");
//variaveis
var nome = "tali";
var idade = 18;
var estudante = true;
//Arrays
var listaDeCompras = ["batata", "arroz", "feijão"];
var notas = [10, 8, 500, 0.6];
//obj
var professor = {
    nome: "talita",
    idade: 18,
    disciplina: ["uc1", "uc2", "uc3", "uc4", "..."]
};
//funcioes
function mensagem() {
    console.log("oi viado");
}
function frase(nome) {
    return "ola ".concat(nome, ", como vai vc?");
}
function fraseOp(nome) {
    console.log("ola" + nome || "mundo");
}
fraseOp("talita");
function calcularValor(valor, desconto) {
    if (desconto === void 0) { desconto = 5; }
    console.log(valor - desconto);
}
calcularValor(100);
calcularValor(100, 10);
var fulano = new Pessoa_1.pessoa("talita", 18);
console.log(fulano.getage());
