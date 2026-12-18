import {Dish} from "../entities/Dish";
import {IDishRepository} from "../interfaces/IDishRepository";
import {IDishRequest, toDishData} from "./DishRequest";

export class CreateDish {

    constructor(private dishRepository: IDishRepository) {}

    public async execute(request: IDishRequest): Promise<Dish>
    {
        return this.dishRepository.add(toDishData(request));
    }
}
