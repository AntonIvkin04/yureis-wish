class Menu extends MoveableObject {
    width = 720;
    height = 480;

    world;

    x = 0;
    
    y = 0;

    constructor(){
        super().loadImage('img/mainmenu/mainmenu_background.png')
        this.world = world;
        this.checkInput()
    }

    /**
     * This function checks the input so it can selecte the right position and restart the game or go back to the main menu
     */

    checkInput(){
       const checkInput = setInterval(() =>{
        this.world.enterPress = true;
            if(this.world.keyboard.ENTER){
                this.world.introMute = true;
                this.world.introMusic.muted = true;
                this.world.enterPress = false;
                this.world.keyboard.ENTER = false;
                this.world.selectorEvent = false;
                clearInterval(checkInput)
                this.animateUp()
            }
        })
    };
    
    /**
     * This function just animates the menu goes up
     */

    animateUp(){
        const animate = setInterval(() =>{
            this.y -= 4;

            if(this.y == -480){
            clearInterval(animate)
            this.world.gamestart = true;
            }

        }, 1000 / 60)
    };
}