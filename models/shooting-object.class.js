class ShootingObject extends MoveableObject {
    width = 26;
    height = 16;
    y = 335
    otherDirection = false;
    speed = 3;
    start_x = 0;
    world;

    isCollided = false;
    isDeleted = false;
    isHitted = false;

    shootSound = new Audio('audio/shot2.wav')

    IMAGES = [
        'img/yurei_combat/attack_shot/shot-1.png',
        'img/yurei_combat/attack_shot/shot-2.png',
        'img/yurei_combat/attack_shot/shot-3.png'
    ]

    constructor(x, otherDirection, world){
        super().loadImage(this.IMAGES[1])
        this.shootSound.play()
        this.shootSound.volume = 0.25;
        this.x = x;
        this.start_x = x;
        this.otherDirection = otherDirection;
        this.world = world;
        this.loadImages(this.IMAGES)
        this.animate(this.IMAGES)
        this.checkDistance()
    }

    /**
     * This function plays the animation in the 
     * giving direction
     * @param {Array} ImageArray 
     */

    animate(ImageArray) {
        if(this.otherDirection){
            this.moveLeft();
        }
        if(!this.otherDirection){
            this.moveRight()
        }
        setInterval(() => {
                let i = this.currentImage % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                this.currentImage++;
        }, 1000 / 6)
    };

    /**
     * This function checks the direction and deletes the shot
     * after reaching a certain point in the x axies
     */

    checkDirection(){
        if(this.otherDirection){
            if(this.x <= this.start_x - 800){
                this.world.deleteFirstObjectFromArray(this.world.shot)
                this.isDeleted = true;
            }
        }
        if(!this.otherDirection){
            if(this.x >= this.start_x + 800){
                this.world.deleteFirstObjectFromArray(this.world.shot)
                this.isDeleted = true;
            }
        }
    };

    /**
     * This funcktion checks the distance by calling the checkDireciton function
     * it also cleas the interval
     */

    checkDistance(){
       const distance = setInterval(() =>{
            if(this.isCollided){
                clearInterval(distance)
            }
            this.checkDirection()
            if(this.isDeleted){
                clearInterval(distance)
            }

        })
    }
}