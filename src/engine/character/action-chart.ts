import { BackpackItem } from "../items/backpack-item.js";
import { Weapon } from "../items/weapon.js";
import { SpecialItem } from "../items/special-item.js";

export class ActionChart {

    private static readonly MAX_BACKPACK_ITEMS = 8;
    private static readonly MAX_GOLD_CROWNS = 50;

    constructor(
        private _combatSkill: number,
        private _maxEndurance: number,
        private _currentEndurance: number = _maxEndurance,
        private _goldCrowns: number = 0,
        private _backpack: BackpackItem[] = [],
        private _rightHand: Weapon | null = null,
        private _leftHand: Weapon | null = null,
        private _specialItems: (SpecialItem | Weapon)[] = [],
        private _isAlive: boolean = true,
        private _hasBackpack: boolean = true,

    ) {}

// Getters and Setters
    // Getters
    public get combatSkill(): number {
        return this._combatSkill;
    }

    public get maxEndurance(): number {
        return this._maxEndurance;
    }

    public get currentEndurance(): number {
        return this._currentEndurance;
    }

    public get goldCrowns(): number {
        return this._goldCrowns;
    }

    public get backpack(): BackpackItem[] {
        return this._backpack;
    }

    public get rightHand(): Weapon | null {
        return this._rightHand;
    }

    public get leftHand(): Weapon | null {
        return this._leftHand;
    }

    public get specialItems(): (SpecialItem | Weapon)[] {
        return this._specialItems;
    }

    public get isAlive(): boolean {
        return this._isAlive;
    }

    public get hasBackpack(): boolean {
        return this._hasBackpack;
    }

    // Setters
    

}