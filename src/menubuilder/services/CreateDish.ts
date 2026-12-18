import {Category} from "../entities/Category";
import {ValidationError} from "../errors";
import {IDishRepository} from "../interfaces/IDishRepository";

export class CreateDish {

    private dishRepository: IDishRepository;

    constructor(dishRepository: IDishRepository) {
        this.dishRepository = dishRepository;
    }

    public async execute(name: string, category: Category): Promise<void>
    {
        if (typeof name !== "string" || name.trim() === "") {
            throw new ValidationError("dish name is required");
        }
        await this.dishRepository.add({
            name: name.trim(),
            category: category.getName(),
        });
    }
}
