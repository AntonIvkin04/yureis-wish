class PickableObject extends DrawableObject {
    IMAGE = 'img/talisman/talsiman.png'
    y = 400;
    x;
    character;
    world;
    direction = -1;
    speed = 0.2;  
    minY = 390;  
    maxY = 405; 

    width = 32;
    height = 32;

    pickUpSound = new Audio('audio/scroll.wav')

    constructor(x) {
        super().loadImage(this.IMAGE)
        this.x = x;
        this.animate()
    }


    /**
     * This funcktion animates and plays the pick up sound when the character 
     * is walking over the "coin"
     */

    animate() {
        const interval = setInterval(() => {
            this.y += this.speed * this.direction;
            if (this.y >= this.maxY || this.y <= this.minY) {
                this.direction *= -1; 
            }
            if(this.pickedUp){
                this.pickUpSound.play()
                this.pickUpSound.volume = 0.25;
                clearInterval(interval)
            }
        }, 1000 / 60);
    }

    /**
     * This acutally animates the pick animation and adds the indicator
     */
    
    animatePick(){
        const interval = setInterval(() =>{
            if(this.x > this.character.x + this.character.width / 2 - 5 ){
                this.x -= 4
                this.y -= 0.2
            }
            if(this.x <= this.character.x + this.character.width / 2 - 5){
                clearInterval(interval)
                this.world.deleteFirstObjectFromArray(this.world.level.talisman)
                this.world.addObjectsToArray(this.world.talismanCache, new TalismanIndicator(this.character.x, this.world))
            }
        })
    }
}