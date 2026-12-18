import {Menu} from "../entities/Menu";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {WeekCalculator} from "./WeekCalculator";

export class GetMenu {
    private menuRepository: IMenuRepository;
    private weekCalculator: WeekCalculator;

    public constructor(weekCalculator: WeekCalculator, menuRepository: IMenuRepository) {
        this.weekCalculator = weekCalculator;
        this.menuRepository = menuRepository;
    }

    public async execute(): Promise<Menu>
    {
        const now = new Date();
        return this.menuRepository.getByWeek(
            this.weekCalculator.year(now),
            this.weekCalculator.execute(now),
        );
    }
}
