class Selector extends MoveableObject{
    width = 64;
    height = 64;

    y = 300;
    x = 230;

    down = false;
    up = true;

    selecteSound = new Audio('audio/Blip_select 10.wav')

    option = 0;

    selecteMore = false;
    world;

    IMAGES = [
        'img/ui/selected_arrow/selecte_arrow.png',
        'img/dialog_assets/encounter-blank.png'
    ]
    
    constructor(){
        super().loadImage(this.IMAGES[0])
        this.loadImages(this.IMAGES)
        this.animate(this.IMAGES)
        this.checkKey();
        this.checkStatus();
    }

    /**
     * this function starst the intervall and calls functions to check
     * what key input is at the moment
     */

    checkKey(){
        setInterval(() =>{
            this.checkKeyboardUp();
            this.checkKeyboardDown();
        })
    }

    /**
     * This checks if the key down key is pressed as an input and 
     * sets the option value
     */

    checkKeyboardDown(){
        if(this.world.keyboard.DOWN){
            this.world.keyboard.DOWN = false;
            this.option = 1;
            this.down = true;
            this.up = false;
        }
    };

    /**
     * This checks if the key up key is pressed as an input and 
     * sets the option value
     */

    checkKeyboardUp(){
        if(this.world.keyboard.UP){
            this.world.keyboard.UP = false;
            this.option = 0;
            this.down = false;
            this.up = true;
        }
    };

    /**
     * This checks if selection more is allowd and 
     * changes the y axies depending on the current option
     */

    checkStatus(){
        setInterval(() =>{
            if(this.selecteMore){
                if(this.down && !this.up){
                    this.y = 350;
                }
    
                if(!this.down && this.up){
                    this.y = 300;
                }
            }
        })
    }

    /**
     * This function animates the selctore key and giving it a blink 
     * effect for better user experience feedback
     * @param {Array} ImageArray 
     */

    animate(ImageArray) {
        setInterval(() => {
            let i = this.currentImage % ImageArray.length;
            let path = ImageArray[i]
            this.img = this.imageCache[path]
            this.currentImage++;
        }, 1000 / 2)
    };
}