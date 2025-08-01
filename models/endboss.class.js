class Endboss extends MoveableObject {

    otherDirection = true;

    hpStatus = new BossStatusBar()
    isHitted = false;

    y = 296;
    x = 3840;

    width = 66;
    height = 148;

    world;

    speedY = 0;
    acceleration = 0.3;

    energy = 20;
    isDead = false;

    isWalking = false;
    stepSoundsBoss = new Audio('audio/stepdirt_3.wav')
    punchSoundBoss = new Audio('audio/endboss-puch.ogg')
    dieSoundBoss = new Audio('audio/death pain grunts.wav')
    playedDeathSound = false;

    halfLifeEvent = false;
    pointRechead = false
    topPointRechead = false;
    onTree = false;
    startSpawnEnemies = false;

    targetLeft = false;
    targetRight = false;
    onTarget = false;

    attackIndex = 0;
    attackPushArray = false;
    hit = false;

    stopPush = false;
    isPushed = false;
    outOfCamera = false;

    collidingL = false;
    collidingR = false;

    directionSet = false;

    path = new EndbosPaths()

    constructor() {
        super().loadImage('img/enemie_oni_movment/walk/walk-1.png',);
        this.loadImages(this.path.IMAGES_IDLE);
        this.loadImages(this.path.IMAGES_WALKING);
        this.loadImages(this.path.IMAGES_JUMP);
        this.loadImages(this.path.IMAGES_DEAD);
        this.loadImages(this.path.IMAGES_ATTACK);
        this.checkEnergy();
        this.startIntervallForSecondPhase();
        this.animate();
    };
    
    animate() {
        this.countCurrentImage();
        this.idleAnimation(this.path.IMAGES_IDLE);
        this.isDeadAnimation(this.path.IMAGES_DEAD);
        this.attackAnimation();
        setTimeout(() => {
            this.introJump()
        }, 100)
        this.jump();
    };
    
    /**
     * This Function starts the intervall to check for secondphase, it got an timeout to prevent console log errors
     */

    startIntervallForSecondPhase(){
        setTimeout(() => {
            this.checkSecondPhase();
            this.checkDialogEnd();
            this.checkEnemesSpawnSecondPhase();
            this.checkSecondPhaseEnd();
        }, 500)
    };

    /**
     * This function checks the the energy of the endboss to activate second phase.
     * it checks in interval
     */

    checkEnergy() {
        const checkEnergy = setInterval(() => {
            this.hpStatus.x = this.x + 6;
            this.hpStatus.y = this.y - 4;
            this.checkIfEnergyIsZero();
            this.checkEnergyForSecondPhase();
            this.hpStatus.setPercentage(this.energy)
            if (this.energy == 0) {
                this.energyForDead()
                clearInterval(checkEnergy)
            }
        })
    };

    /**
     * This function checks if the energy is 0 or blow to set it to 0 to perevent errors
     */

    checkIfEnergyIsZero(){
        if (this.energy <= 0) {
            this.energy = 0;
        }
    };

    /**
     * This function checks if the energy reached 10 to activate second phase and change 
     * all needed variables to needed values
     */

    checkEnergyForSecondPhase(){
        if (this.energy <= 10 && !this.halfLifeEvent) {
            this.world.secondEncounter = true;
            this.world.blinkTimeout = false;
            this.halfLifeEvent = true;
            this.world.character.isShooting = false;
            this.world.character.isScreaming = false;
            this.world.secondPhaseOni = true;
        }
    };

    /**
     * This function checks if the endboss is dead, changes all neede variable and stats the win screen
     */

    energyForDead(){
        this.currentImage = 0;
        this.isDead = true;
        this.world.dialogOni = true;
        this.world.character.isShooting = false;
        this.world.character.isScreaming = false;
        this.world.character.winnerScreen()
    };

    /**
     * This function checks the current Image to change width and height with the right index
     * for smoother animation
     * 
     * @param {array} array current Image array
     * @param {number} i current Index
     */

    checkImageWidth(array, i) {
        if (array[i]) {
            this.width = array[i].width;
            this.height = array[i].height;
        }
    };

    /**
     * This function starts the Idle Animation and checks if it is allowed
     * 
     * @param {array} ImageArray current used Image array
     */

    idleAnimation(ImageArray) {
        setInterval(() => {
            if (!this.isDead && !this.isWalking && !this.attack) {
                let i = this.currentImage % ImageArray.length;
                let path = ImageArray[i]
                this.img = this.imageCache[path]
            }
        }, 1000 / 6)
    };

    /**
     * This function counts the currentImage index to calculate current index for loop
     */

    countCurrentImage() {
        setInterval(() => {
            this.currentImage++;
        }, 1000 / 6)
    };

    /**
     * This function checks if the dialog is ended so the endboss can start target the player
     */

    checkDialogEnd() {
        const check = setInterval(() => {
            if(this.world){
                if (this.world.bossFight) {
                    this.checkTargetPlayer();
                    this.targetPlayer();
                    clearInterval(check)
                }
            }
        })
    }

    /**
     * This function cheks if the endboss is allow to jump and set every variable ready for the 
     * endboss to jump, it calls mulitple function
     */

    jump() {
        setInterval(() => {
            if ((this.y < 296 || this.speedY < 0) && !this.world.secondPhaseOni){
                this.stopFromJumpingOutOfCamera()
                this.y += this.speedY;
                this.speedY += this.acceleration
                this.changeImageDependsOnDireciton()
                this.checkJumpDirection()
                this.stopJump()
            }
        }, 1000 / 60)
    };

    /**
     * This function checks if the endboss is going out of camera to prevent this 
     * it sets the variable, so the jump function can change
     */

    stopFromJumpingOutOfCamera(){
        if (this.isPushed && !this.stopPush && (this.x <= 2825 || this.x >= 3505)) {
            this.outOfCamera = true;
            this.stopPush = true;
        }

        if (!this.stopPush) {
            this.outOfCamera = false;
        }
    };
    
    /**
     * This Function checks if the endboss is fliyng up or down to change image for better experience
     */

    changeImageDependsOnDireciton(){
        if (this.speedY < 0) {
            this.loadImage('img/enemie_oni_movment/jump/jump-4.png');
        }
        if (this.speedY > 0) {
            this.loadImage('img/enemie_oni_movment/jump/jump-5.png');
        }
    };

    /**
     * This function checks in which direction the endboss needs to fly depend on the variable
     */

    checkJumpDirection(){
        if (this.otherDirection && !this.isPushed) {
            this.x -= 6
        }

        if (!this.otherDirection && !this.isPushed) {
            this.x += 6
        }
    };

    /**
     * This function stops the endboss from jumping further it adds the oppisit values
     */

    stopJump(){
        if ((this.world.character.x < this.x) && this.isPushed && !this.outOfCamera) {
            this.x += 12
        }

        if ((this.world.character.x > this.x) && this.isPushed && !this.outOfCamera) {
            this.x -= 12
        }
    };

    /**
     * This function checks if the endboss got pushed or is jumping itsefl
     */

    checkPush() {
        const push = setInterval(() => {
            if (this.isPushed) {
                if (this.y >= 295) {
                    clearInterval(push)
                    this.isPushed = false;
                    this.stopPush = false;
                }
            }
        })
    };

    /**
     * This function starts the intro Jump and clears its self interval
     */

    introJump() {
        const introInterval = setInterval(() => {
            if(this.world){
                if (this.world.bossCameraAnimationEnd) {
                    this.speedY = -10;
                    clearInterval(introInterval);
                    setTimeout(() => {
                        this.world.dialogDuo = true;
                    }, 2000)
                }
            }
        }, 1000 / 60)
    };

    /**
     * This function checks where the player is to start the right target event
     */
    
    checkTargetPlayer() {
        setInterval(() => {
            let targetP = this.world.character.x
            this.checkCurrentEvent()
            if (!this.world.secondEncounter && !this.world.character.isDead && !this.world.dialog && !this.world.secondPhaseOni && !this.isDead) {
                this.checkIfEndbossIsOnTarget(targetP)
                this.checkTargetLeft(targetP)
                this.checkTargetRight(targetP)
            };
        })
    };

    /**
     * This function checks the current event, to allow the endboss to target or not 
     */

    checkCurrentEvent(){
        if (this.world.secondEncounter || this.world.dialog) {
            this.speed = 0;
            this.isWalking = false;
            this.targetLeft = false;
            this.targetRight = false;
        }
    };

    /**
     * This function checks if the endboss is on target and set the variables 
     * the endboss starts to attack if on target
     * 
     * @param {number} targetP the current x value from the character
     */

    checkIfEndbossIsOnTarget(targetP){
        if (this.x == targetP + 64 || this.x == targetP - 64 || (this.x < targetP + 64 && this.x > targetP - 64)) {
            this.speed = 0;
            this.onTarget = true;
            this.isWalking = false;
            this.targetLeft = false;
            this.targetRight = false;
            this.attack = true;
        } else {
            this.onTarget = false;
        }
    };

    /**
     * This function checks if the player is on the left side from endboss
     * 
     * @param {number} targetP current x value from player
     */

    checkTargetLeft(targetP){
        if ((this.x > targetP && !this.onTarget && !this.attack && !this.isPushed) || this.world.oniAttackCache.length >= 1 && (this.collidingR && !this.hit)) {
            this.speed = 0.8;
            this.targetRight = false;
            this.targetLeft = true;
            this.collidingR = false;
        }
    };

    /**
     * This function checks if the player is on the right side from endboss
     * 
     * @param {number} targetP current value from player
     */

    checkTargetRight(targetP){
        if ((this.x < targetP && !this.onTarget && !this.attack && !this.isPushed) || this.world.oniAttackCache.length >= 1 && (this.collidingL && !this.hit)) {
            this.speed = 0.8;
            this.targetLeft = false;
            this.targetRight = true;
            this.collidingL = false;
        }
    };

    /**
     * This function starts the target depends on the targetLeft or targetRight variable
     */

    targetPlayer(){
        this.walkingAnimate()
        setInterval(() => {
            if (this.targetLeft) {
                this.otherDirection = true;
                this.isWalking = true;
                this.x -= this.speed;
            }
            if (this.targetRight) {
                this.otherDirection = false;
                this.isWalking = true;
                this.x += this.speed;

            }
        })
    };

    /**
     * This function starts the attack animation and creats the attacking object
     */

    attackAnimation(){
        setInterval(() => {
            if (this.attack && !this.isDead && (this.energy > 0)) {
                let i = this.attackIndex % this.path.IMAGES_ATTACK.length;
                this.checkImageWidth(this.path.IMAGES_ATTACK_DIMENSION, i)
                let path = this.path.IMAGES_ATTACK[i]
                this.img = this.imageCache[path]
                this.checkIndexAndCreateAttackingObject()
                this.attackIndex++;
                this.checkAttackDirection();
                this.EndAnimationAtLastIndex();
            }
        }, 1000 / 3)
    };

    /**
     * This function create the attacking object after right index for smooth experience
     */

    checkIndexAndCreateAttackingObject(){
        if (this.attackIndex == 2 && !this.attackPushArray) {
            this.attackPushArray = true;
            this.punchSoundBoss.play()
            this.punchSoundBoss.volume = 0.25;
            if (this.otherDirection) {
                this.world.addObjectsToArray(this.world.oniAttackCache, new AttackOniObject(this.x, this.y))
            }

            if (!this.otherDirection) {
                this.world.addObjectsToArray(this.world.oniAttackCache, new AttackOniObject(this.x + 66, this.y))
            }
        }
    };

    /**
     * This function checks which direction the endboss is attacking to 
     * set the postion right for the attacking object
     */

    checkAttackDirection(){
        if (this.otherDirection) {
            this.x -= 8;
            if (this.attackPushArray) {
                this.world.oniAttackCache[0].x -= 8;
            }
        }

        if (!this.otherDirection) {
            this.x += 8;
            if (this.attackPushArray) {
                this.world.oniAttackCache[0].x += 8;
            }
        }
    };

    /**
     * This function checks if the attack animation ends to delete the attacking object 
     * and set the right variables
     */

    EndAnimationAtLastIndex(){
        if (this.attackIndex >= this.path.IMAGES_ATTACK.length) {
            this.loadImage(this.path.IMAGES_ATTACK[3])
            setTimeout(() => {
                this.world.deleteFirstObjectFromArray(this.world.oniAttackCache)
                this.changeVariableAtLastIndex()
                if (this.otherDirection) {
                    this.x += 32;
                };
                if (!this.otherDirection) {
                    this.x -= 32;
                };

            }, 200)
        };
    };

    /**
     * This function changes the variable after the last index
     */

    changeVariableAtLastIndex(){
        this.attack = false
        this.attackIndex = 0;
        this.width = 66;
        this.height = 148;
        this.attackPushArray = false;
        this.hit = false;
        this.directionSet = false;
        this.world.character.hitFromOni = false;
    };

    /**
     * This function starts the walking animation and changes the image path 
     */

    walkingAnimate() {
        setInterval(() => {
            if (this.isWalking && !this.attack) {
                this.stepSoundsBoss.play()
                this.stepSoundsBoss.volume = 0.25;
                let i = this.currentImage % this.path.IMAGES_WALKING.length;
                let path = this.path.IMAGES_WALKING[i]
                this.img = this.imageCache[path]
                this.currentImage++;
            }
        }, 1000 / 6)
    };

    /**
     * This function start the dead animation, aswell checks when the animation ended to set blank img
     * @param {array} ImageArray current used Image array with patsh
     */

    isDeadAnimation(ImageArray) {
        const dead = setInterval(() => {
            if (this.isDead){
                if(!this.playedDeathSound){
                    this.dieSoundBoss.play()
                    this.dieSoundBoss.volume = 0.25;
                    this.playedDeathSound = true;
                }
                let i = this.currentImage % ImageArray.length;
                this.checkImageWidth(this.path.IMAGES_DEAD_DIMENSION, i)
                let path = ImageArray[i]
                this.img = this.imageCache[path]
                if (this.currentImage >= this.path.IMAGES_DEAD.length){
                    clearInterval(dead)
                    this.loadImage(this.path.IMAGES_DEAD[5])
                }
            } else {
            }
        }, 1000 / 12)
    };

    /**
     * This function checks if the secondphase is true to start the secondphase
     * in slow interval to prevent errors
     */

    checkSecondPhase() {
        const checkSecondphase = setInterval(() => {
            if(this.world){
                if (this.world.secondPhaseOni && !this.world.secondEncounter && !this.world.dialog) {
                    this.secondPhase()
                    clearInterval(checkSecondphase)
                }
            }
        }, 100)
    };

    /**
     * this function calls all function for the secondphase animation, it checks aswell if the 
     * endboss is on the tree (end scene for secondphase)
     */

    secondPhase() {
        this.setSpeedYforJump()
        const secondPhase = setInterval(() => {
            this.checkIfJumpPointReached()
            this.walkToJumpPointRight()
            this.walkToJumpPointLeft()
            this.checkWhenTopPointReached()
            this. jumpWhenPointReached()
            if (this.onTree) {
                this.changeBackgroundColor()
                clearInterval(secondPhase)
            };
        })
    };

    /**
     * This function checks if the jump point is reached so the endboss can jump
     */

    checkIfJumpPointReached(){
        if (Math.abs(this.x - 2850) <= 5) {
            this.isWalking = false;
            this.pointRechead = true;
            this.otherDirection = false;
        }
    };

    /**
     * This function checks if the endboss needs to walk right to endpoint
     */

    walkToJumpPointRight(){    
        if (this.x <= 2850 && !this.pointRechead) {
            this.isWalking = true;
            this.otherDirection = false;
            this.x += 1;
            if (this.y >= 284) {
                this.y -= 0.5;
            }
        }
    };

    /**
     * This function checks if the endboss needs to walk left to endpoint
     */

    walkToJumpPointLeft(){
        if (this.x >= 2840 && !this.pointRechead) {
            this.isWalking = true;
            this.otherDirection = true;
            this.x -= 1;
            if (this.y >= 284) {
                this.y -= 0.5;
            }
        }
    };

    /**
     * This function starts the jump if the endboss is reached the jump point
     */

    jumpWhenPointReached(){
        if (this.pointRechead && !this.onTree) {
            this.y += this.speedY;
            if (this.x <= 3060) {
                this.x += 1
            }
            if (this.speed < 0) {
                this.loadImage('img/enemie_oni_movment/jump/jump-4.png')
            }
            if (this.speed > 0) {
                this.loadImage('img/enemie_oni_movment/jump/jump-5.png')
            }
            this.speedY += this.acceleration
        }
    };

    /**
     * This function checks when the endboss reached to top point and when the endboss is on the tree
     * to set the variables for other functions
     */

    checkWhenTopPointReached(){
        if (this.y <= -35) {
            this.topPointRechead = true;
        }
        if (this.y >= 0 && this.topPointRechead) {
            this.onTree = true;
        }
    };

    /**
     * This function changes the background images to "change" the color to red
     */

    changeBackgroundColor(){
        this.startSpawnEnemies = true;
        this.world.background.splice(21, 0, new Background(42, 2160))
        this.world.background.splice(22, 0, new Background(52, 2160))
        this.world.background.splice(23, 0, new Background(122, 2160))
        this.world.background.splice(24, 0, new Background(42, 2880))
        this.world.background.splice(25, 0, new Background(52, 2880))
        this.world.background.splice(26, 0, new Background(62, 2860))
    };

    /**
     * This function spawns the enemies 
     */

    spawnEnemiesFunction(){
        this.world.level.enemies[1] = { soul: new Soul(3700, 0, 0, false) };
        this.world.level.enemies[2] = { soul: new Soul(2660, 0, 1, false) };
        this.world.level.enemies[3] = { soul: new Soul(3880, 0, 0, false) };
        this.world.level.enemies[4] = { soul: new Soul(2600, 0, 1, false) };
        this.world.level.enemies[5] = { soul: new Soul(3840, 0, 0, false) };
        this.world.level.enemies[6] = { soul: new Soul(1720, 1, 1, false) };
    };

    /**
     * This function set the variable for the enemies who spawns so they their function 
     * can access the variables
     */

    setVariableForEnemies(){
        Object.keys(this.world.level.enemies).forEach((key) => {
            this.world.level.enemies[key].soul.level = this.world.level
            this.world.level.enemies[key].soul.world = this.world
            this.world.level.enemies[key].soul.index = key
        });
    };

    /**
     * This function checks when the enemies have to spawn in secondphase
     */

    checkEnemesSpawnSecondPhase() {
        const spawnEnemies = setInterval(() => {
            if (this.startSpawnEnemies) {
                this.spawnEnemiesFunction();
                this.setVariableForEnemies();
                clearInterval(spawnEnemies)
            }
        })
    };

    /**
     * This function checks if the enemies are "dead" and returns true
     * 
     * @returns {boolean}
     */

    checkObjectEmpty(){
        return Object.keys(this.world.level.enemies).length === 0;
    };

    /**
     * This function set the y variable for the jump down
     */

    setSpeedYforJump() {
        let speedSet = false;
        const speedInterval = setInterval(() => {
            if (this.pointRechead) {
                this.speedY = -2
                this.acceleration = 0.3
                speedSet = true;
            }

            if (speedSet && this.topPointRechead) {
                this.speed = 1;
                this.acceleration = 0.1
                clearInterval(speedInterval)
            }

        })
    };

    /**
     * This function checks when the second phase is ended to set the speedy value
     */

    checkSecondPhaseEnd(){
        const checkEndPhase = setInterval(() => {
            if(this.world){
                if(this.world.secondPhaseOni && this.onTree && this.checkObjectEmpty()){
                    this.endSecondPhase()
                    this.speedY = 5
                    clearInterval(checkEndPhase)
                }
            }
        }, 200)
    };

    /**
     * This functions ends the scondphase
     */


    endSecondPhase(){
        const jumpDown = setInterval(() => {
            if(this.y >= 296){
                this.y += this.speedY;
                this.speedY += this.acceleration
            }else{
                this.world.secondPhaseOni = false;
                this.speedY = 0;
                this.acceleration = 0.3
                clearInterval(jumpDown)
            }
        })
    };
}