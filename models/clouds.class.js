class Cloud extends MoveableObject {

    startX;
    startY;

    paths = new CloudPaths()

    exectued = false
    exectuedDelete = false

    randomIndex = Math.floor(Math.random() * this.paths.imagesPath.length);
    randomImage = this.paths.imagesPath[this.randomIndex].path

    constructor(i) {

        super().loadImage(this.randomImage)

        this.height = this.paths.imagesPath[this.randomIndex].height
        this.width = this.paths.imagesPath[this.randomIndex].width

        this.y = 108 + Math.random() * 60;
        this.startY = this.y
        this.checkIndexForPositon(i)

        const moving = setInterval(() => {
            if(!this.exectuedDelete){
                this.updatePosition()
            }
            if(this.exectuedDelete){
                clearInterval(moving)
            }
            }, 1000 / 60)

    }

    /**
     * This function checks the index and place the 
     * cloud at the given x value 
     * @param {number} i 
     */

    checkIndexForPositon(i){ 
        if(i == 2){
            this.setRandomPositionX(720)
        }

        if(i == 3){
            this.setRandomPositionX(720, 1440)

        }

        if(i == 4){
            this.setRandomPositionX(1440, 2880)
        }

        if(i == 5){
            this.setRandomPositionX(2880, 3000)
        }

        if(i == 1){
             this.setRandomPositionX(3600, 4000)
        }
    }

    /**
     * This function updates the position and calls the delete and 
     * generate function at a certain x point
     */
    
    updatePosition(){
        this.x -= 1;
        if(this.x < -200 && !this.exectued){
           this.generateNewClouds()
            this.exectued = true
        }

        if(this.x < -700 && !this.exectuedDelete){
            this.deleteClouds()
            this.exectuedDelete = true
        }
    }

    /**
     * This functions calls a world function and pushes a new object into the array with 
     * given values
     */

    generateNewClouds(){
        world.addObjectsToArray(world.level.clouds, new Cloud(1))
    }

    /**
     * This functions deletes the first cloud object from the world
     */

    deleteClouds(){
        world.deleteFirstObjectFromArray(world.level.clouds)
    }

    /**
     * This function set a random position in a certain field for the clouds
     * so the generation feels natrual 
     * @param {number} min 
     * @param {number} max 
     */

    setRandomPositionX(min, max){

        this.x = Math.random() * min;
        
        if(max){
            this.x = Math.random() * (max - min) + min;
        }
    }
}