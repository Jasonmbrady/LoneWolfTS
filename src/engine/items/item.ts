import { WeaponType } from "./weapon-type.js";
export abstract class Item {
    public type: WeaponType | null = null;
    constructor(
        public readonly name: string, 
        public readonly description: string,
    ) {}
}