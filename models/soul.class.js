class Soul extends MoveableObject {
    width = 84;
    height = 132;
    framesIndex;

    speedY = 0;
    acceleration = 0.3;

    isPushed = false;
    pushIndex = 0;

    hpStatus = new EnemieStatusBar()

    level;
    world;
    index;

    dead = false;
    died = false;

    resetCurrentImage = false;
    isCollided = false;

    spawnRange = 0;

    energy = 5;

    direction = 0;

    path = new SoulPaths()

    approachingSoundWalker = new Audio('audio/Monster-1.wav')
    stepsoundsWalker = new Audio('audio/stepdirt_3.wav')

    approachingSoundRunner = new Audio('audio/Monster-8.wav')
    stepsoundsRunner = new Audio('audio/stepdirt_1.wav')

    dieSound = new Audio('audio/monster-16.wav')

    deathSoundPlayed = false;
    type;

    constructor(spawn, type, direction, range) {
        super().loadImage('img/enemie_soul_movment/walk/walk-1.png');
        this.loadImages(this.path.IMAGES_DYING)
        this.loadImages(this.path.IMAGES_WALKING)
        this.loadImages(this.path.IMAGES_RUNNING)
        this.loadImages(this.path.IMAGES_HURT)
        this.checkTypeConstructor(type)
        this.direction = direction
        this.x = spawn;
        this.type = type;
        setTimeout(() => {
            this.checkSpawn(spawn, type, range)
        }, 100)
        this.checkEnergy();
    }

    /**
     * This function checks what type of soul is this object
     * 0 is for slow and 1 for fast soul, it defiens the speed values
     * @param {number} type 
     */

    checkTypeConstructor(type){
        if (type == 0) {
            this.speed = 0.2 + Math.random() * 0.06;
            this.framesIndex = 0.6
            this.spawnRange = 400;
        }
        if (type == 1) {
            this.speed = 0.8 + Math.random() * 0.06;
            this.framesIndex = 0.6
            this.spawnRange = 800;
        }
    };

    /**
     * This function returns true when character is over spawn range
     * aswell if range is not defiend it returns true
     * @param {number} spawn 
     * @param {number} range 
     * @returns {boolean}
     */

    checkSpawnRange(spawn, range) {
        if (range) {
            if(this.world){
                if(this.world.character.x >= spawn - this.spawnRange){
                    return true
                }
            }
        }
        if (!range) {
            return true
        }
    };

    /**
     * This function checks in an intervall if the character is 
     * over the spawn range, it plays the choosen sound aswell
     * @param {number} spawn 
     * @param {number} type 
     * @param {number} range 
     */

    checkSpawn(spawn, type, range) {
        const interval = setInterval(() => {
            if (this.checkSpawnRange(spawn, range)){

                if(type == 0){
                    this.approachingSoundWalker.play();
                    this.approachingSoundWalker.volume = 0.075;
                }
                if(type == 1){
                    this.approachingSoundRunner.play();
                    this.approachingSoundRunner.volume = 0.075;
                }

                clearInterval(interval)
                this.checkSpawnDirection()
                this.checkSpawnType(type)
            }
        })
    };

    /**
     * This function checks what type this object is 
     * and defiends the correct images
     * @param {number} type 
     */

    checkSpawnType(type){
        if (type == 0) {
            this.animate(this.path.IMAGES_WALKING);
        }
        if (type == 1) {
            this.animate(this.path.IMAGES_RUNNING);
        }
    };

    /**
     * This function checks what direction the soul is spawing
     * to move the right direction
     */

    checkSpawnDirection(){
        if (this.direction == 0) {
            this.moveLeft();
            this.otherDirection = false;
        }
        if (this.direction == 1) {
            this.moveRight();
            this.otherDirection = true;
        }
    };

    /**
     * This function checks the current energy status
     * and sets the dead variable true if the energy is <= 0
     */

    checkEnergy() {
        const checkEnergy = setInterval(() => {
            this.hpStatus.x = this.x + 16;
            this.hpStatus.y = this.y - 20;
            if (this.energy <= 0){
                this.energy = 0;
            } 
            if (this.energy == 0){
                this.dead = true;
                setTimeout(() => {
                    clearInterval(checkEnergy)
                }, 2000)
            }
        })
    };

    /**
     * This function starts the animation for walking 
     * and for the dead
     * @param {array} array current Image array
     */

    animate(array){
        const animate = setInterval(() => {
            if (!this.isPushed){
                this.checkTypeSound()
                this.animateAlive(array)
                this.animateDead()
                if (this.died) {
                    this.loadImage(this.path.IMAGES_DYING[8])
                    world.deleteObjectBasedOnId(this.level.enemies, this.index)
                    clearInterval(animate)
                }
            }
        }, 1000 / 6)
    };

    /**
     * Checks what type of sound should be played for the walking part 
     */

    checkTypeSound(){
        if(this.type == 0){
            this.stepsoundsWalker.play();
            this.stepsoundsWalker.volume = 0.025
        }
        if(this.type == 1){
            this.stepsoundsRunner.play();
            this.stepsoundsRunner.volume = 0.025    
        }
    }

    /**
     * This function resets the current Index so 
     * the animation begins at 0 again
     */

    resetCurrentImageFunc(){
        if (!this.resetCurrentImage) {
            this.currentImage = 0;
            this.resetCurrentImage = true;
        }
    };

    /**
     * This function animates the death and set variable 
     */

    animateDead(){
        if (this.dead && !this.died){
            this.playDeathSound()
            this.speed = 0;
            this.resetCurrentImageFunc()
            let i = this.currentImage % this.path.IMAGES_DYING.length;
            this.checkImageWidth(i)
            let path = this.path.IMAGES_DYING[i]
            this.img = this.imageCache[path]
            this.currentImage++;
            this.setDiedTrue()
        }
    };

    playDeathSound(){
        if(!this.deathSoundPlayed){
            this.dieSound.play()
            this.dieSound.volume = 0.075;
            this.deathSoundPlayed = true;
        }
    };

    /**
     * This function sets the died variable after the animation ends at last index
     */

    setDiedTrue(){
        if (this.currentImage >= this.path.IMAGES_DYING.length) {
            this.died = true;
        }
    };

    /**
     * This function starts the animation for walking
     * @param {array} array current Image array
     */

    animateAlive(array){
        if (!this.dead && !this.isPushed){
            let i = this.currentImage % array.length;
            let path = array[i]
            this.img = this.imageCache[path]
            this.currentImage++;
        }
    };

    /**
     * This was the first checkImageWidth so its bigger than the others
     * it still does the same, it changes the object with and height depending on current index
     * @param {number} i 
     */

    checkImageWidth(i) {
        if (this.path.dimensions[i]) {
            this.width = this.path.dimensions[i].width;
            this.height = this.path.dimensions[i].height;
            if (this.path.dimensions[i].y) {
                this.y = this.y + this.path.dimensions[i].y;
            }
            if (this.path.dimensions[i].x) {
                this.x = this.x - this.path.dimensions[i].x;

            }
        }
    };

    /**
     * This function checks which direction the object gets pushed 
     * to fly the following direciton
     */

    checkPushDirection(){
        if (this.otherDirection) {
            if (this.type == 0) {
                this.x -= 6
            }
            if (this.type == 1) {
                this.x -= 12
            }
        }
        if (!this.otherDirection) {
            if (this.type == 0) {
                this.x += 6
            }

            if (this.type == 1) {
                this.x += 12
            }
        }
    };

    /**
     * This function does the push away logic from the ability 
     * it sets the speedY and the accelration after a certain point is reached
     * it resets
     */

    pushFromScream(){
        this.pushFromScreamAnimate(this.path.IMAGES_HURT)
        const interval = setInterval(() => {
            this.y += this.speedY;
            this.speedY += this.acceleration
            this.checkPushDirection()
            if (this.y >= 312) {
                clearInterval(interval)
                this.isPushed = false
                this.speedY = 0;
            }
        }, 1000 / 60)
    };

    /**
     * This function animates the push away, it also makes sure after the animation ends 
     * the last image will load, thats why its longer than the other function
     * @param {array} ImageArray current Image array
     */

    pushFromScreamAnimate(ImageArray){
        const push = setInterval(() => {
            if (this.isPushed){
                let i = this.pushIndex % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                this.pushIndex++;
                if (this.pushIndex >= this.path.IMAGES_HURT.length) {
                    clearInterval(push)
                    this.pushIndex = 0;
                    this.loadImage(this.path.IMAGES_HURT[2])
                }
            }
        }, 1000 / 6)
    };

}