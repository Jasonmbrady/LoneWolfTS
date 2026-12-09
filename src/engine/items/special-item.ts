import {Item} from "./item.js";

export class SpecialItem extends Item {
    constructor(
        name: string,
        description: string,
    ) {
        super(name, description);
    }
};