class Level {
    clouds;
    leaf;
    enemies;
    endboss;
    encounter;
    dialogEnter;
    dialog;
    talisman;


    level_end_x = 3450;

    constructor(clouds, leaf, enemies, endboss, encounter, dialogEnter, dialog, talisman){
        this.enemies = enemies;
        this.leaf = leaf;
        this.endboss = endboss;
        this.encounter = encounter;
        this.dialogEnter = dialogEnter;
        this.dialog = dialog;
        this.clouds = clouds;
        this.talisman = talisman
    }

}