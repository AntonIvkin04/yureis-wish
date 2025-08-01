class MoveableObject extends DrawableObject {
    speed = 0.10;
    energy = 100;

    /**
     * This function checks if the object is collding with the current object
     * by checking when the values are overstepping
     * @param {value} mo 
     * @returns 
     */

    isColliding(mo) {
        return (
            this.x < mo.x + mo.width &&
            this.x + this.width > mo.x &&
            this.y < mo.y + mo.height &&
            this.y + this.height > mo.y
        );
    }
    
    /**
     * This makes the x axis move left by subtraction
     */
    moveLeft(){
      setInterval(() => {
            this.x -= this.speed
        })
    }

    /**
     * This makes the x axies move right by addation
     */

    moveRight() {
      setInterval(() => {
            this.x += this.speed
        })
    }
}