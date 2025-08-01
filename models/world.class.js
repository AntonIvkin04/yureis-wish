class World {
    character = new Charakter();
    moveObj = new MoveableObject();
    level = level1
    statusBar = new StatusBar();
    ressourceBar = new RessourceBar();
    talismanBar = new TalismanBar();
    talismanCache = [];
    shot = [];
    ability = [];
    abilityWave = [];
    oniAttackCache = [];
    solidBackground = [];
    background = [];
    introMusic = new Audio('audio/intro.mp3')
    introMute = false;
    backgroundWind = new Audio('audio/wind1.wav')
    pushSound = new Audio('audio/swish-9.wav')
    souldDamaged1 = new Audio('audio/monster-17.wav')
    souldDamaged2 = new Audio('audio/monster-15.wav')
    moon = new Moon()
    background_x = -2160;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    character_x;
    setCharacter_x;
    camera_on_forward = false;
    camera_on_backward = false;
    x_positon_middle = 360;
    staticCameraSwitch = false;
    bossAnimation = false;
    bossCameraPosition = 360;
    bossCameraPositionSet = false;
    bossCameraAninmationStart = false;
    bossCameraAnimationEnd = false;
    bossFight = false;
    currentEnd = 0;
    encounterStarted = false;
    firstEncounter = false;
    secondEncounter = false;
    blinkTimeout = false;
    dialog = false;
    dialogEnd = false;
    dialogEnter = false;
    dialogYurei = false;
    dialogDuo = false;
    dialogHalfLifeOni = false;
    secondPhaseOni = false;
    dialogOni = false;
    firstDialogYurei = false;
    enterPress = false;
    restartText = false;
    restart = false;
    winnerText = false;
    winner = false;
    r = false;
    l = false;
    selectorEvent = true;
    selector = new Selector()
    menu = new Menu()
    gamestart = false;
    collision = new Collision()
    restartClass = new Restart()
    dialogClass = new MoreDialog()


    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.updateLeafPostion();
        this.setBackground();
        this.checkCollisions();
        this.draw();
    }

  
    /**
     * checks all collision in interval
     */

    checkCollisions() {
        setInterval(() => {
            this.collision.checkCollisionsEnemiesWithCharacter()
            this.collision.checkCollisionsShot()
            this.collision.checkCollisionsTalismanPickUp()
            this.collision.checkCollisionsOnisHandAttack()
            this.collision.checkCollisionsAbilityOnOni()
        })
    }

    /**
     * Updates the Leaf position
     */

    updateLeafPostion() {
        setInterval(() => {
            this.level.leaf.forEach(leaf => {
                leaf.world = this;
            })
        })
    }

    /**
     * plays on of two sounds depends on random number n
     * @param {number} n 
     */

    playSoulDamagedSound(n){
        if(n > 0.5){
            this.souldDamaged1.play()
            this.souldDamaged1.volume = 0.25;
        }
        if(n < 0.5){
            this.souldDamaged2.play()
            this.souldDamaged2.volume = 0.25;
        }
    }

    /**
     * Sets the world so all objects can access the variables and data
     */

    setWorld() {
        this.collision.world = this;
        this.character.world = this;
        this.dialogClass.world = this;
        this.restartClass.world = this;
        this.character.moon = this.moon;
        this.moon.world = this;
        this.character_x = this.character.x;
        this.setCharacter_x = this.character.x;
        this.menu.world = this;
        this.selector.world = this;
        this.level.endboss.world = this;
        this.level.encounter.first.world = this;
        this.level.encounter.halfLifeOni.world = this;
        this.level.dialog.yureiDialog.world = this;
        this.level.dialog.yureioniDialog.world = this;
        this.level.dialog.yureiFirstDialog.world = this;
        this.level.dialog.dialogHalfLifeOni.world = this;
        this.level.dialog.oniDialog.world = this;

        this.level.talisman.forEach(t => {
            t.character = this.character
            t.world = this
        })

        Object.keys(this.level.enemies).forEach(key => {
            this.level.enemies[key].soul.level = this.level
            this.level.enemies[key].soul.world = this
            this.level.enemies[key].soul.index = key
        })
    }

    /**
     * Sets the background since there are more layers
     * it also switches between 2 layers
     */

    setBackground() {
        for (let i = 0; i < 6; i++) {
            this.background_x += 720;
            this.solidBackground.push(new Background(1, this.background_x))
            this.background.push(new Background(4, this.background_x))
            this.background.push(new Background(5, this.background_x))
            this.background.push(new Background(6, this.background_x))
            this.background_x += 720;
            this.solidBackground.push(new Background(1, this.background_x))
            this.background.push(new Background(4, this.background_x))
            this.background.push(new Background(5, this.background_x))
            this.background.push(new Background(12, this.background_x))
        }
    }

    staticCamera() {
        this.ctx.translate(-(this.x_positon_middle) + 360, 0)
    }

    invertStaticCamera() {
        this.ctx.translate(this.x_positon_middle - 360, 0)
    }

    /**
     * plays the animation boss with the cam
     */

    animationStartBoss() {
        this.bossAnimation = true
        if (!this.bossCameraAninmationStart && this.dialogEnd) {
            const animationCamera = setInterval(() => {
                if (this.x_positon_middle < 3180) {
                    this.x_positon_middle += 2;
                    this.moon.x += 2;
                } else {
                    this.bossCameraAnimationEnd = true;
                    clearInterval(animationCamera)
                }
            }, 1000 / 60)
            this.bossCameraAninmationStart = true;
        }
    }

    /**
     * this function shows the talisman
     */

    talsiman() {
        this.talismanBar.x = this.x_positon_middle - 349 + 20
        this.ctx.font = "21px DialogFont";
        this.ctx.fillStyle = "white";
        this.ctx.fillText(`x ${this.talismanBar.amount}`, this.talismanBar.x + 44, this.talismanBar.y + 22);
        this.addToMap(this.talismanBar)
    }

    /**
     * this function shows after game over
     */

    restartTextFunction() {
        this.ctx.font = "21px DialogFont";
        this.ctx.fillStyle = "white";
        this.ctx.fillText(`Du hast ${this.talismanBar.amount} Talismane gesammelt.`, this.x_positon_middle - 175, 240)
   
    }

    /**
     * This function display the ui
     */

    showUi() {
        this.statusBar.setPercentage(this.character.energy)
        this.statusBar.x = this.x_positon_middle - 349 + 20
        this.addToMap(this.statusBar)
        this.ressourceBar.setPercentage(this.character.ressource)
        this.ressourceBar.x = this.x_positon_middle - 349 + 20
        this.addToMap(this.ressourceBar)
        this.talsiman()
    }


    /**
     * Checks when Character walks right
     */

    characterWalkingRight(){
        if (this.x_positon_middle + 8 >= this.character_x && this.x_positon_middle <= this.character_x && this.keyboard.RIGHT && !this.bossAnimation && !this.bossFight && !this.character.isDead) {
            this.ctx.translate(this.camera_x + 10, 0);
            this.character.updatePositionRight = true;
            this.r = true;
        }
    }

    /**
     * Checks when Character walks left
     */

    characterWalkingLeft(){
        if (this.x_positon_middle - 338 <= this.character_x && this.character_x <= this.x_positon_middle - 330 && this.keyboard.LEFT && !this.bossAnimation && !this.bossFight && !this.character.isDead) {
            this.ctx.translate(this.camera_x - 320, 0);
            this.character.updatePositionLeft = true;
            this.l = true;
        }
    }

    /**
    * Checks when camerea static switches true
    */

    setStaticCameraSwitchTrue(){
        if (!this.l && !this.r) {
            this.staticCameraSwitch = true;
        }
    }

    /**
    * Checks when camerea static switches false
    */

    setStaticCameraSwitchFalse(){
        if (this.l || this.r) {
            this.staticCameraSwitch = false;
        }
    }

    staticCameraSwitchFunction(){
        if (this.staticCameraSwitch) {
            this.staticCamera()
        }
    }
    
    /**
    * Checks show hp status soul
    */

    showHpStatusSoul(){
        Object.values(this.level.enemies).forEach((e) => {
            if (e.soul.isHitted && !e.soul.dead) {
                this.addToMap(e.soul.hpStatus)
            }
        })
    }

    /**
    * Checks show hp status endboss
    */

    showHpStatusEndboss(){
        if(this.level.endboss.isHitted && !this.level.endboss.isDead) {
            this.addToMap(this.level.endboss.hpStatus)
        }
    }

    /**
     * Selector check when to display
     */

    checkWhenSelectorIsDisplay(){
        if(this.selectorEvent){
            this.enterPress = true;
            this.addToMap(this.selector)
        }
    }

    /**
     * Check when l & r and translate camera 
     * 
     */

    translateCamera(){
        if (!this.l) {
            this.character.updatePositionLeft = false
        }

        if (!this.r) {
            this.character.updatePositionRight = false
        }

        if (this.r) {
            this.ctx.translate(-this.camera_x - 10, 0);
            this.r = false;
        }

        if (this.l) {
            this.ctx.translate(-(this.camera_x - 320), 0);
            this.l = false;
        }
    }

    /**
    * Static switch camera invert 
    */

    checkWhenCmeraInvert(){
        if (this.staticCameraSwitch) {
            this.invertStaticCamera()
            this.staticCameraSwitch = false;
        }
    }

    /**
     * This function draws everything, with request Animation it calls himself everytime the gpu alows it
     */

    addAllObjectsToMap(){
        this.addObjectsToMap(this.solidBackground);
        this.addToMap(this.moon);
        this.addObjectsToMap(this.background);
        this.shot.x = this.character_x + 90
        this.addObjectsToMap(this.shot);
        this.addObjectsToMap(this.level.talisman);
        this.addObjectsToMap(this.talismanCache);
        this.addToMap(this.character);
        this.addObjectsToMap(this.abilityWave);
        this.addObjectsToMap(this.ability);
        this.addObjectsToMap(this.oniAttackCache);
        this.addEnemysToMap(this.level.enemies);
        this.showHpStatusSoul()
        this.showHpStatusEndboss()
        this.addToMap(this.level.endboss);
        this.addObjectsToMap(this.level.clouds);
    }

    allDialogClassFunction(){
        this.dialogClass.encounterFunction('firstEncounter', 'first', this.character_x + 30, this.character_x + 22, this.character.otherDirection)
        this.dialogClass.encounterFunction('secondEncounter', 'halfLifeOni', this.level.endboss.x + 22, this.level.endboss.x + 22, this.level.endboss.x.otherDirection)
        this.dialogClass.checkWhenSoloDialogYurei()
        this.dialogClass.checkWhenSoloDialogOni()
        this.dialogClass.checkSoloDialogHalfLifeOni()
        this.dialogClass.checkDialogYurei()
        this.dialogClass.checkDialogDuo()
        this.dialogClass.checkShowUi()
        this.dialogClass.checkWhenDialogEnter()
    }

    draw() {
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.dialogClass.bossAnimationHandling()
        this.characterWalkingRight()
        this.characterWalkingLeft()
        this.setStaticCameraSwitchTrue()
        this.setStaticCameraSwitchFalse()
        this.staticCameraSwitchFunction()
        this.addAllObjectsToMap()
        this.allDialogClassFunction()
        this.restartClass.checkWhenGameIsOverOrWon()
        this.restartClass.checkWhenRestartText()
        this.restartClass.gameLogicStart()
        this.checkWhenSelectorIsDisplay()
        this.translateCamera()
        this.checkWhenCmeraInvert()
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    /**
     * Add objects to map
     * @param {value} objs 
     */

    addObjectsToMap(objs) {
        objs.forEach(o => {
            this.addToMap(o)
        });
    }   

    /**
     * add more objects from array to map
     * @param {value} objs 
     */
    addEnemysToMap(objs) {
        Object.values(objs).forEach(e => {
            this.addToMap(e.soul)
        })

    }

    /**
     * add to map
     * @param {value} mo 
     */
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo)
        }

        mo.draw(this.ctx)

        if (mo.otherDirection) {
            this.flipImageBack(mo)
        }
    }

    /**
     * this funcktion flips the iamge with translate and scale
     * @param {value} mo 
     */

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1
    }

    /**
     * Flip this image back
     * @param {value} mo 
     */

    flipImageBack(mo) {
        this.ctx.restore();
        mo.x = mo.x * -1
    }

    /**
     * 
     * @param {value} objs 
     * @param {value} push 
     */

    addObjectsToArray(objs, push) {
        objs.push(push)
    }

    /**
     * 
     * @param {value} objs 
     */
    deleteFirstObjectFromArray(objs) {
        objs.shift();
    }

    /**
     * 
     * @param {value} objs 
     */
    deleteLastObjectFromArray(objs) {
        objs.pop();
    }

    /**
     * 
     * @param {value} obj 
     * @param {value} id 
     */
    deleteObjectBasedOnId(obj, id) {
        delete obj[id]
    }
}