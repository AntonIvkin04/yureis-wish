class AbilityObject extends MoveableObject {
    y = 292;
    width = 78;
    height = 150;
    speed = 2;
    startX = 0;

    constructor(x) {
        super()
        this.loadImage('img/yurei_combat/ability/blank.png')
        this.x = x;
        this.startX = x;
        this.updateHitBox()
    }

    /**
     * This functions makes the ability object bigger so it syncs with the
     * shockwave objects and the feedback feels good
     */
    
    updateHitBox(){
        const interval = setInterval(() =>{
            this.width += this.speed * 2;
            this.x -= this.speed;
            this.height += 0.8
            this.y -= 0.8;
            if(this.x <= this.startX - 800){
                clearInterval(interval)
            }
        })
    }
}

class ShockWaveLeft extends MoveableObject {
    width = 461 / 6;
    height = 561 / 6;
    y = 292;
    speed = 1.6
    startX;
    otherDirection = true;

    constructor(x) {
        super()
        this.loadImage('img/yurei_combat/ability/shokwave.png')
        this.x = x
        this.startX = x;
        this.moveLeftAndCheck()
    }

    /**
     * This function moves the object left and stops at a certain point
     */

    moveLeftAndCheck() {
        const interval = setInterval(() => {
            this.x -= this.speed
            if(this.x <= this.startX - 800){
                clearInterval(interval)
            }
        })
    }

}

class ShockWaveRight extends MoveableObject {
    width = 461 / 6;
    height = 561 / 6;
    speed = 1.6
    y = 292;
    startX;

    constructor(x) {
        super()
        this.loadImage('img/yurei_combat/ability/shokwave.png')
        this.x = x + 78
        this.startX = x;
        this.moveRightAndCheck()
    }

    /**
     * This function moves the object right and stops at a certain point
     */
    moveRightAndCheck(){
       const interval = setInterval(() => {
            this.x += this.speed
            if(this.x >= this.startX + 78 + 800){
                clearInterval(interval)
            }
        })
    }

}

class AttackOniObject extends MoveableObject {
    width = 78 / 2;
    height = 150;
    
    constructor(x, y){
        super().loadImage('img/yurei_combat/ability/blank.png')
        this.x = x 
        this.y = y
    }
}

