class Encounter extends MoveableObject {
    x = 2896
    y = 260

    width = 32;
    height = 32;

    startVariable;
    encounterVariable;

    world;

    otherDirection = false;

    isBlinking = false;
    timerBlinking = 0;

    endEncounter = false;

    blinking = [
        'img/dialog_assets/encounter.png',
        'img/dialog_assets/encounter-blank.png',
    ]

    constructor(startVariable, encounterVariable) {
        super().loadImages(this.blinking)
        this.startVariable = startVariable;
        this.encounterVariable = encounterVariable;
        this.startBlinking(this.blinking)
        this.loadImage(this.blinking[1])
    }

    /**
     * This function is way to big for that what it does
     * it only makes the encounter symbole blink twice at the start :D
     * and allows the player to press enter after the blinking ends 
     * @param {Array} ImageArray current Image Array
     */

    startBlinking(ImageArray) {
        const blinkAnimation = setInterval(() => {
            if (this.isBlinking) {
                let i = this.currentImage % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                this.currentImage++;
                this.timerBlinking++;
            } else {
            }
            
            if (this.timerBlinking >= 8) {
                clearInterval(blinkAnimation)
                this.loadImage(this.blinking[0])
                this.startDialog()
                setTimeout(() => {
                    this.world.dialogEnter = true;
                }, 1000)
            }
        }, 1000 / 8)
    };

    /**
     * This function starts the dialog after the player presses enter 
     * because of the @param {string} startVariable it nows which dialog has to start
     */

    startDialog() {
        const dialog = setInterval(() => {
            if(this.world.keyboard.ENTER){
                this.world[this.startVariable] = true;

                this.world[this.encounterVariable] = false;

                this.world.keyboard.ENTER = false;
                this.world.dialogEnter = false;
                this.endEncounter = true;
            }

            if(this.endEncounter){
                clearInterval(dialog)
            }
        })
    }
}