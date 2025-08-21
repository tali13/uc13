export class pessoa{
    private name:string;
    private age:number;


	constructor(name: string, age: number) {
		this.name = name;
		this.age = age;
	}
     

    /**
     * Getter $name
     * @return {string}
     */
	public getname(): string {
		return this.name;
	}

    /**
     * Getter $age
     * @return {number}
     */
	public getage(): number {
		return this.age;
	}

    /**
     * Setter $name
     * @param {string} value
     */
	public setname(value: string) {
		this.name = value;
	}

    /**
     * Setter $age
     * @param {number} value
     */
	public setage(value: number) {
		this.age = value;
	}
    


    
}