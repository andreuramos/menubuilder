import {Dish} from "../entities/Dish";
import {NotFoundError} from "../errors";
import {IDishRepository} from "../interfaces/IDishRepository";

export class GetDish
{
    constructor(private dishRepository: IDishRepository) {}

    public async execute(id: number): Promise<Dish>
    {
        const dish = Number.isInteger(id) ? await this.dishRepository.getById(id) : null;
        if (!dish) {
            throw new NotFoundError("dish " + id + " not found");
        }
        return dish;
    }
}
