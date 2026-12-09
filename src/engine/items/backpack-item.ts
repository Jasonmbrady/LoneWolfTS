import { Item } from "./item.js";

export class BackpackItem extends Item {
    constructor(
        name: string,
        description: string,
    ) {
        super(name, description);
    }
}