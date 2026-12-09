import { Item } from "./item.js";
import { WeaponType } from "./weapon-type.js";
export class Weapon extends Item {
    
    constructor(
        name: string,
        description: string,
        public readonly type: WeaponType,
        public readonly combatSkillBonus: number = 0,
        public readonly isSpecialItem: boolean = false,

    ) {
        super(name, description);
    }
}