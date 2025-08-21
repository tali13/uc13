export class User{
     id: number;
     nome: string;
     email: string;

 

	constructor(id: number, nome: string, email: string) {
		this.id = id;
		this.nome = nome;
		this.email = email;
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
     * Getter $email
     * @return {string}
     */
	public get $email(): string {
		return this.email;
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
     * Setter $email
     * @param {string} value
     */
	public set $email(value: string) {
		this.email = value;
	}
  

}

export let usuarios: User[]=[]; //representa nosso banco