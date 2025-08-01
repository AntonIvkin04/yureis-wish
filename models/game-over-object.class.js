class GameOver extends MoveableObject {
    width = 720;
    height = 470;

    world;

    x = 0
    y = -480
    true = false;

    constructor(x, world){
        super()
        this.loadImage('img/gameover/game-over-background.png')
        this.x = x;
        this.world = world;
        this.animate()
    }

    /**
     * This function animates the game over screen, so it comes from top to bottom
     * after it reached a certain point it allows the player to interact with the selector
     */

    animate(){
        const animate = setInterval(() =>{
            if(this.true){
                this.y += 4;
                this.world.selector.x = this.world.x_positon_middle - 130
            }
            if(this.y == 4){
            this.world.selector.selecteMore = true;
            this.world.selectorEvent = true;
            clearInterval(animate)
            this.checkInput()
            }

        }, 1000 / 60)
    }

    /**
     * This function checks the input from the player, so the player can restart the game 
     * or go back to menu, to restart the game xD 
     */

    checkInput(){
        this.world.enterPress = true;
        setInterval(() =>{
            if(this.world.keyboard.ENTER){
                this.world.keyboard.ENTER = false;
                this.world.enterPress = false;
                if(this.world.selector.option == 0){
                    this.world.restartClass.restartGame()
                }
                if(this.world.selector.option == 1){
                    this.world.backgroundWind.muted = true;
                    this.world.restartClass.restartGame(true)
                }
            }
        })
    }


}

class Winner extends MoveableObject {
    width = 720;
    height = 470;

    world;

    x = 0
    y = -480
    true = false;

    constructor(x, world){
        super()
        this.loadImage('img/winner/winner-background.png')
        this.x = x;
        this.world = world;
        this.animate()
    }

    /**
     * This function animates the winner screen, so it comes from top to bottom
     * at a certain point it allows the player to use the selector
     */

    animate(){
        const animate = setInterval(() =>{
            if(this.true){
                this.y += 4;
                this.world.selector.x = this.world.x_positon_middle - 130
            }
            if(this.y == 4){
            this.world.selector.selecteMore = true;
            this.world.selectorEvent = true;
            clearInterval(animate)
            this.checkInput()
            }
        }, 1000 / 60)
    }

    /**
     * This function checks the input from the player, so the player can restart the game 
     * or go back to menu, to restart the game xD
     */

    checkInput(){
        this.world.enterPress = true;
        setInterval(() =>{
            if(this.world.keyboard.ENTER){
                this.world.keyboard.ENTER = false;
                this.world.enterPress = false;
                if(this.world.selector.option == 0){
                    this.world.restartClass.restartGame()
                }
                if(this.world.selector.option == 1){
                    this.world.backgroundWind.muted = true;
                    this.world.restartClass.restartGame(true)
                }
            }
        })
    }

}