export class Produto{
   id:number;
   nome:string;
  quantidade:number;


	

	constructor($id: number, $nome: string, $quantidade: number) {
		this.id = $id;
		this.nome = $nome;
		this.quantidade = $quantidade;
	}
 

    /**
     * Getter $id
     * @return {number}
     */
	public get $id(): number {
		return this.id;
	}

    /**
     * Getter $nome
     * @return {string}
     */
	public get $nome(): string {
		return this.nome;
	}

    /**
     * Getter $quantidade
     * @return {number}
     */
	public get $quantidade(): number {
		return this.quantidade;
	}

    /**
     * Setter $id
     * @param {number} value
     */
	public set $id(value: number) {
		this.id = value;
	}

    /**
     * Setter $nome
     * @param {string} value
     */
	public set $nome(value: string) {
		this.nome = value;
	}

    /**
     * Setter $quantidade
     * @param {number} value
     */
	public set $quantidade(value: number) {
		this.quantidade = value;
	}
	
}
export let produtos: Produto[]=[]; //representa nosso banco