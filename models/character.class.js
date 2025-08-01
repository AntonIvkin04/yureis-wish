class Charakter extends MoveableObject {
    y = 292;
    x = 35;

    width = 78;
    height = 150;

    world;

    setCharactersPostion = false;
    updatePositionRight = false;
    updatePositionLeft = false;

    moon;
    leaf;

    shootingIndexImage = 0;
    isShooting = false;
    otherDirectionShoot = false;

    screamIndexImage = 0;
    isScreaming = false;

    isHurt = false;
    untouchable = false;

    isDead = false;
    died = false;

    hitFromOni = false;

    winner;
    isWon = false;
    gameover;
    isGameover = false;

    deadIntervall;

    ressource = 100;

    path = new YureisPath()

    screamSound = new Audio('audio/yurei-scream.wav')
    yureiHurtSound1 = new Audio('audio/yurei-hurt.wav')
    yureiHurtSound2 = new Audio('audio/yurei-hurt-2.wav')
    yureisDeathSound = new Audio('audio/DEATH -- High ugh ouch!.mp3')

    constructor() {
        super().loadImage('img/yurei_movement/idle/idle-2.png');
        this.loadImages(this.path.IMAGES_IDLE);
        this.loadImages(this.path.IMAGES_WALKING);
        this.loadImages(this.path.IMAGES_HURT);
        this.loadImages(this.path.IMAGES_DEAD);
        this.loadImages(this.path.IMAGES_SHOOING);
        this.loadImages(this.path.IMAGES_ABILITY);
        this.animate();
    };

    animate() {
        this.countCurrentImage();
        this.idleAnimation(this.path.IMAGES_IDLE);
        this.walkingAnimation(this.path.IMAGES_WALKING);
        this.isHurtAnimation(this.path.IMAGES_HURT);
        this.isDeadAnimation(this.path.IMAGES_DEAD);
        this.isAbilityAnimation(this.path.IMAGES_ABILITY)
        this.isShootingAnimation(this.path.IMAGES_SHOOING);
    };

    /**
     * This function changes the widht and height depending on the current 
     * image. So the animation will run smooth
     * 
     * @param {array} array the current selected array to check for widht and height
     * @param {number} i the index to selecte the right picture
     */

    checkImageWidth(array, i) {
        if (array[i]) {
            this.width = array[i].width;
            this.height = array[i].height;
        }

    }

    /**
     * This function counts the currentImage, which is there for to calculate the 
     * right index
     */

    countCurrentImage() {
        setInterval(() => {
            this.currentImage++;
        }, 1000 / 6)
    };

    /**
     * This function changes the current Image with the next Image in an interval 
     * to make an animation 
     * 
     * @param {array} ImageArray the array where the pictures are paths
     */

    idleAnimation(ImageArray) {
        setInterval(() => {
            if (!this.isDead && !this.isScreaming && !this.isShooting) {
                let i = this.currentImage % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
            }
        }, 1000 / 6)
    };

    /**
     * This function get called after the character collieded with an enemie 
     * it takes 10 energy from the @param {number} energy.
     * 
     */

    setIsHurt() {
        this.isHurt = true
        this.playHurtSound(Math.random());
        if (this.energy > 0) {
            this.energy -= 10
            setTimeout(() => {
                this.isHurt = false;
                this.untouchable = false;
                this.width = 78;
                this.height = 150;
            }, 500)
        }
        if (this.energy <= 0) {
            this.currentImage = 0
            this.isHurt = false;
            this.yureisDeathSound.play()
            this.yureisDeathSound.volume = 0.25;
            this.isDead = true;
        }
    }

    /**
     * This function plays one of two hurt sounds
     */

    playHurtSound(n){
        if(n > 0.5){
            this.yureiHurtSound1.play()
            this.yureiHurtSound1.volume = 0.25;
        }

        if(n < 0.5){
            this.yureiHurtSound2.play()
            this.yureiHurtSound2.volume = 0.25;
        }
    }

    /**
     * This function starts the hurt animation and changes the current image path 
     * in an intervall
     * 
     * @param {array} ImageArray the current used array with images path
     */

    isHurtAnimation(ImageArray) {
        setInterval(() => {
            if (this.isHurt) {
                this.world.keyboard.ATTACK = false;
                this.world.keyboard.ABILITY = false;
                this.isShooting = false;
                let i = this.currentImage % ImageArray.length;
                this.checkImageWidth(this.path.IMAGES_HURT_DIMENSION, i)
                this.checkUntouchable(i)
                let path = ImageArray[i]
                this.img = this.imageCache[path]
            } else {
            }
        }, 1000 / 12)
    };

    /**
     * This function checks the current index to set the untouchable event
     * 
     * @param {number} i 
     */

    checkUntouchable(i) {
        if (i == 3) {
            this.untouchable = true;
        }
        if (i == 6) {
            this.untouchable = false;
        }
    };

    /**
     * This function stats the death animation, it also checks when the animation ended 
     * to start the game over screen.
     * 
     * @param {array} ImageArray current Iamge array with paths
     */

    isDeadAnimation(ImageArray) {
        const dead = setInterval(() => {
            if (this.isDead) {
                let i = this.currentImage % ImageArray.length;
                this.checkImageWidth(this.path.IMAGES_DEAD_DIMENSION, i)
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                if (this.currentImage >= this.path.IMAGES_DEAD.length) {
                    clearInterval(dead)
                    this.loadImage(this.path.IMAGES_DEAD[6])
                    this.startGameOver()
                }
            } else {
            }
        }, 1000 / 12)
    };

    /**
     * This function starts the gameover screen 
     */

    startGameOver() {
        this.gameover = new GameOver(this.world.x_positon_middle - 360, this.world)
        this.gameover.true = true;
        this.isGameover = true
    };

    /**
     * This function stats the win screen
     */

    winnerScreen() {
        const win = setInterval(() => {
            if (!this.world.dialogOni && this.world.level.endboss.isDead) {
                this.winner = new Winner(this.world.x_positon_middle - 360, this.world)
                this.winner.true = true;
                this.isWon = true;
                clearInterval(win)
            }
        })
    };

    /**
     * This function starts the shooting animation, it also controls the variable so the player cant
     * hold the shoot key. It also checks if the current event allows shooting
     * 
     * @param {array} ImageArray current used Image Array with paths
     */

    isShootingAnimation(ImageArray) {
        setInterval(() => {
            this.checkIfEvent()
            if (this.world.keyboard.ATTACK && !this.world.bossAnimation && !this.isHurt && !this.world.dialog && !this.isScreaming && !this.world.secondEncounter && this.world.gamestart && !this.isDead) {
                this.checkDireciton()
                this.checkIndexForPositionAndCreateShootingObject()
                this.world.keyboard.ABILITY = false;
                this.isShooting = true;
                let i = this.shootingIndexImage % ImageArray.length;
                this.checkImageWidth(this.path.IMAGES_SHOOT_DIMENSION, i)
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                this.shootingIndexImage++;
                this.EndShootingAnimationAtLastIndex()
            } else {
            }
        }, 1000 / 12)
    };

    /**
     * This function checks the current event
     */
    
    checkIfEvent(){
        if (this.world.secondEncounter || this.world.dialog) {
            this.width = 78;
            this.height = 150;
        }
    };

    /**
     * This function checks direction for shooting
     */

    checkDireciton(){
        if (this.otherDirection && !this.otherDirectionShoot) {
            this.x -= 42
            this.otherDirectionShoot = true;
        }
    };

    /**
     * This function checks the current Index to create the shooting objects at the right time
     * for smooth animation
     */

    checkIndexForPositionAndCreateShootingObject(){
        if (this.shootingIndexImage == 3) {
            if (this.otherDirection) {
                this.world.addObjectsToArray(this.world.shot, new ShootingObject(this.x, true, this.world))
            } else {
                this.world.addObjectsToArray(this.world.shot, new ShootingObject(this.x + 120, false, this.world))
            }
        }
    };

    /**
     * This function checks when the animation ends to change variables back
     */

    EndShootingAnimationAtLastIndex(){
        if (this.shootingIndexImage >= this.path.IMAGES_SHOOING.length) {
            this.world.keyboard.ATTACK = false;
            this.loadImage(this.path.IMAGES_SHOOING[6])
            if (this.otherDirectionShoot) {
                this.x += 42
            }
            this.otherDirectionShoot = false;
            setTimeout(() => {
                this.width = 78;
                this.height = 150;
            }, 50)
            this.shootingIndexImage = 0;
            this.isShooting = false;
        }
    };

    /**
     * This function starts the ability animation it also creates the ability objects after
     * 
     * @param {array} ImageArray current Iamge array with paths
     */

    isAbilityAnimation(ImageArray){
        setInterval(() => {
            if (this.world.keyboard.ABILITY && !this.world.bossAnimation && !this.isHurt && !this.world.dialog && !this.isShooting && this.world.gamestart && !this.isDead) {
                this.setVariableBeforAbility()
                let i = this.screamIndexImage % ImageArray.length;
                this.checkImageWidth(this.path.IMAGES_ABILITY_DIMENSION, i)
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                this.screamIndexImage++;
                this.CreateAbilityObject()
                this.EndAbilityAnimationAtLastIndex()
            } else {
            }
        }, 1000 / 12)
    };

    /**
     * This function creates the ability objects at the right index for smooth animation
     * it also calls the consume ressources function
     */

    CreateAbilityObject(){
        if (this.screamIndexImage == 1) {
            this.screamSound.play()
            this.screamSound.volume = 0.25;
            this.world.addObjectsToArray(this.world.abilityWave, new ShockWaveLeft(this.x))
            this.world.addObjectsToArray(this.world.ability, new AbilityObject(this.x))
            this.world.addObjectsToArray(this.world.abilityWave, new ShockWaveRight(this.x))
            this.consumeRessource()
        }
    };

    /**
     * This function checks the end of the ability animation to change variables 
     * and delete the temporary ability objects
     */

    EndAbilityAnimationAtLastIndex(){
        if (this.screamIndexImage >= this.path.IMAGES_ABILITY.length) {
            this.loadImage(this.path.IMAGES_ABILITY[3])
            this.checkImageWidth(this.path.IMAGES_ABILITY_DIMENSION, 3)
            setTimeout(() => {
                this.setVariableAfterAbility()
                this.deleteAbilityObjectsFromWorld()
            }, 250)
        }
    };

    /**
     * This function changes the variables befor ablitiy use
     */

    setVariableBeforAbility(){
        this.isScreaming = true;
        this.world.keyboard.ATTACK = false;
    };

    /**
     * This function changes the variables after ability use
     */

    setVariableAfterAbility(){
        this.world.keyboard.ABILITY = false;
        this.width = 78;
        this.height = 150;
        this.screamIndexImage = 0;
    };

    /**
     * This functuion deletes the ability objects and changes the screaming variable
     */

    deleteAbilityObjectsFromWorld(){
        setTimeout(() => {
            this.world.deleteFirstObjectFromArray(this.world.abilityWave)
            this.world.deleteFirstObjectFromArray(this.world.ability)
            this.world.deleteFirstObjectFromArray(this.world.abilityWave)
            this.isScreaming = false;
        }, 200)
    };

    /**
     * This function starts the walking animation, aswell it calles all neccessarry function for the character
     * to move and update postions for the world and moon
     * 
     * @param {array} ImageArray current Image Array to change images
     */

    walkingAnimation(ImageArray) {
        this.animateWalkingCharacter(ImageArray)
        setInterval(() => {
            this.walkRight()
            this.walkLeft()
            this.updatePositionForWorld()
            this.world.camera_x = -this.x + 350;
            this.updatePositonForMoon()
            this.world.character_x = this.x
        }, 1000 / 60);
    };

    /**
     * This function actually plays the walking animation and changes the image path from this class
     * 
     * @param {array} ImageArray current  Image array
     */

    animateWalkingCharacter(ImageArray){
        setInterval(() => {
            if ((!this.world.bossAnimation && (this.world.keyboard.RIGHT || this.world.keyboard.LEFT)) && !this.isDead && !this.world.secondEncounter && !this.world.dialog && !this.isScreaming && !this.isShooting) {
                let i = this.currentImage % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
            }
        }, 1000 / 6)
    };

    /**
     * This function checks if the user wants to move right and changes the x value to move right
     */

    walkRight(){
        if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x && !this.world.bossAnimation && (!this.isHurt || this.untouchable) && !this.isDead && !this.isShooting && !this.world.secondEncounter && !this.world.dialog && !this.isScreaming && this.world.gamestart) {
            this.x += 6
            this.otherDirection = false;
        }
    };

    /**
     * This function checks fi the user want to move left and chagnes the x value to move left
     */

    walkLeft(){
        if (this.world.keyboard.LEFT && this.x > this.world.currentEnd && !this.world.bossAnimation && (!this.isHurt || this.untouchable) && !this.isDead && !this.isShooting && !this.world.secondEncounter && !this.world.dialog && !this.isScreaming && this.world.gamestart) {
            this.x -= 6
            this.otherDirection = true;
        }
    };

    /**
     * This function updates the world position if the character set the updatePosition variable true
     */

    updatePositionForWorld(){
        if (this.updatePositionRight) {
            this.world.x_positon_middle = this.x
        }

        if (this.updatePositionLeft) {
            this.world.x_positon_middle = this.x + 330
        }
    };

    /**
     * This function updates the moon position and checks if it allow to move, for realistic walking experience
     */

    updatePositonForMoon(){
        if (this.updatePositionRight || this.updatePositionLeft) {
            if (this.updatePositionRight && this.x < this.world.level.level_end_x && !this.world.keyboard.LEFT && (!this.isHurt || this.untouchable) && !this.isDead && !this.isShooting && !this.isScreaming && !this.world.secondEncounter && !this.world.dialog) {
                this.moon.x += 5.8
            }

            if (this.updatePositionLeft && this.x > 0 && !this.world.keyboard.RIGHT && (!this.isHurt || this.untouchable) && !this.isDead && !this.isShooting && !this.isScreaming && !this.world.secondEncounter && !this.world.dialog) {
                this.moon.x -= 5.8
            }
        }
    };

    /**
     * This function regenarte ressource every second so the player have a 5 second cooldown 
     * for his abilitys
     */

    regenerationRessource() {
        const interval = setInterval(() => {
            this.ressource += 20
            if (this.ressource >= 100) {
                clearInterval(interval)
            }
        }, 1000)
    };
    
    /**
     * This function consumes the ressource and start the regenartion after an abilitys was used
     */

    consumeRessource() {
        const interval = setInterval(() => {
            this.ressource -= 10
            if (this.ressource <= 0) {
                this.regenerationRessource();
                clearInterval(interval)
            }
        }, 100)
    };
}

