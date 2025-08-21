export class Sociedade{
id:number;
nome:String; 
tipo:string; 
raca:string; 
arma:string; 
status:string; 




	constructor($id: number, $nome: String, $tipo: string, $raca: string, $arma: string, $status: string) {
		this.id = $id;
		this.nome = $nome;
		this.tipo = $tipo;
		this.raca = $raca;
		this.arma = $arma;
		this.status = $status;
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
     * @return {String}
     */
	public get $nome(): String {
		return this.nome;
	}

    /**
     * Getter $tipo
     * @return {string}
     */
	public get $tipo(): string {
		return this.tipo;
	}

    /**
     * Getter $raca
     * @return {string}
     */
	public get $raca(): string {
		return this.raca;
	}

    /**
     * Getter $arma
     * @return {string}
     */
	public get $arma(): string {
		return this.arma;
	}

    /**
     * Getter $status
     * @return {string}
     */
	public get $status(): string {
		return this.status;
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
     * @param {String} value
     */
	public set $nome(value: String) {
		this.nome = value;
	}

    /**
     * Setter $tipo
     * @param {string} value
     */
	public set $tipo(value: string) {
		this.tipo = value;
	}

    /**
     * Setter $raca
     * @param {string} value
     */
	public set $raca(value: string) {
		this.raca = value;
	}

    /**
     * Setter $arma
     * @param {string} value
     */
	public set $arma(value: string) {
		this.arma = value;
	}

    /**
     * Setter $status
     * @param {string} value
     */
	public set $status(value: string) {
		this.status = value;
	}


};
export let personagem: Sociedade[]=[]; //representa nosso banco

