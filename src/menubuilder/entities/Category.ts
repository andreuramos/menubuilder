import {ValidationError} from "../errors";

export class Category
{
    public static readonly NAMES: ReadonlyArray<string> = [
        "pescado", "carne", "legumbre", "pasta", "verdura", "especial",
    ];

    private readonly name: string;

    constructor(name: string) {
        if (name === undefined || name === null || name === "") {
            throw new ValidationError("category is required");
        }
        if (Category.NAMES.indexOf(name) === -1) {
            throw new ValidationError(name + " is not a valid category");
        }
        this.name = name;
    }

    public getName(): string
    {
        return this.name;
    }
}
