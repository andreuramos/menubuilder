export class Dish
{
    private readonly id: number;
    private readonly name: string;
    private readonly category: string;

    constructor(id: number, name: string, category: string) {
        this.id = id;
        this.name = name;
        this.category = category;
    }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getCategory(): string {
        return this.category;
    }
}
