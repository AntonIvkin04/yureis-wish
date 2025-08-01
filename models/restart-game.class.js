class Restart {

    world;

    /**
   * Clear all activ Intervales, it checks the highist ID with a new interval
   */

    clearAllIntervals() {
        let highestId = setInterval(() => { }, 0);
        for (let i = 0; i <= highestId; i++) {
            clearInterval(i);
        }
    }

    /**
     * Sets all Objects to restart the game state
     */

    setAllObjects() {
        this.world.character = new Charakter();
        this.world.moveObj = new MoveableObject();
        this.world.moon = new Moon();
        this.world.statusBar = new StatusBar();
        this.world.ressourceBar = new RessourceBar();
        this.world.talismanBar = new TalismanBar();
        this.world.selector = new Selector();
    }

    /**
     * This function restarts the game, depends on the boolean paramenter it 
     * will restarts the game instant or go to the menu first
     * @param {boolean} a 
     */

    restartGame(a) {

        this.clearAllIntervals()

        Object.values(this.world.level.enemies).forEach((e) => {
            e.soul.stepsoundsWalker.muted = true;
            e.soul.stepsoundsRunner.muted = true;
        })

        this.setAllObjects()

        initNewLevel();
        this.world.level = new Level(level1Config.cloud, level1Config.leaves, level1Config.souls, level1Config.endboss, level1Config.encounter, level1Config.dialogEnter, level1Config.dialog, level1Config.pickableObject);
        setWorldConfig();

        if (a) {
            this.world.menu = new Menu()
            this.world.selectorEvent = true;
            this.world.gamestart = false;
        }

        this.world.setWorld();
        this.world.setBackground();
        this.world.checkCollisions();
        checkMute()
    }

    
    /**
     * Game start logic with menu
     */

    gameLogicStart(){
        if(!this.world.gamestart){

            this.world.introMusic.play().catch(error => {
            });

            this.world.introMusic.volume = 0.025;
            this.world.introMusic.loop = true;
            this.world.addToMap(this.world.menu)
        }

        if(this.world.gamestart){
            this.world.backgroundWind.play();
            this.world.backgroundWind.volume = 0.25;
            this.world.backgroundWind.loop = true;
        }
    }

        /**
     * check when game is over & when game is won
     */

        checkWhenGameIsOverOrWon(){
            if (this.world.character.isGameover) {
                this.world.addToMap(this.world.character.gameover)
            }
    
            if (this.world.character.isWon) {
                this.world.addToMap(this.world.character.winner)
            }
        }
    
        /**
         * Check restart text
         */
    
        checkWhenRestartText(){
            if (this.world.restartText) {
                this.world.restartTextFunction()
            }
        }


}