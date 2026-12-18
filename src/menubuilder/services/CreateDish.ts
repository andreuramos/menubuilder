import {Category} from "../entities/Category";
import {IDishRepository} from "../interfaces/IDishRepository";

export class CreateDish {

    private dishRepository: IDishRepository;

    constructor(dishRepository: IDishRepository) {
        this.dishRepository = dishRepository;
    }

    public async execute(name: string, category: Category): Promise<void>
    {
        await this.dishRepository.add({
            name,
            category: category.getName(),
        });
    }
}
