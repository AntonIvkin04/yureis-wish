class Leaf extends MoveableObject {
    x = 360;
    y = -20;
    width = 24;
    height = 24;
    y_speed = 0.5;
    y_acceleration;
    x_driftspeed = 1.5;
    x_drift = 1;
    x_positon_middle = 360
    world;
    setTimeout_for_leaf;
    value_of_ground;


    exectued = false;
    deleteExectued = false;

    constructor(x) {
        super().loadImage('img/more_background_elements/leaf.png')
        this.applyGravityLeaf()

        let max = x + 1040;
        let min = x + 200;

        this.x = Math.random() * (max - min) + min;
        this.y_acceleration = Math.random() * (0.05 - 0.01) + 0.01;
        this.setTimeoutForLeaf = Math.random() * (1500 - 200) + 200;
        this.max_y_speed = Math.random() * (-2 - -5) + -5;

    }

    /**
     * This function calculate the random generated gravity for a varation of different 
     * falling leafs
     */
    calculateGravity(){
        if (this.y < 420) {

            this.x_driftspeed -= Math.random() * (0.05 - 0.02) + 0.02;
            this.x += Math.sin(this.x_drift) * this.x_driftspeed;

            if(this.y_speed <= this.max_y_speed){
                this.y_speed = this.max_y_speed
            }

            this.y -= this.y_speed
            this.y_speed -= this.y_acceleration

        }
    };

    /**
     * This function checks when a new leaf need to be generated so there will always be shown 
     * 4 leafs flying
     */

    checkGenerateNewLeaf(){
        if(this.y >= 240 && !this.exectued){
            this.exectued = true;
            setTimeout(() => {
                this.generateNewLeaf(world.x_positon_middle)
            }, this.setTimeout_for_leaf)
                
        }
    }

    /**
     * This function starts the animation and calls all necessary functions
     * it also deletes the leaf as soon as they land on the ground for more than 1 second
     */

    applyGravityLeaf() {
        const fall = setInterval(() => {
            this.y_acceleration = Math.random() * (0.05 - 0.01) + 0.01;
            this.calculateGravity()
            this.checkGenerateNewLeaf()
            if(this.y >= 420 && !this.deleteExectued){
                setTimeout(() => {
                    this.deleteLeaf()
                }, 1200)
                this.deleteExectued = true;
                clearInterval(fall)
            }
        }, 1000 / 60)
    }
    /**
     * this function generates a new leaf in the world class 
     * with a given positon
     * @param {number} x 
     */
    generateNewLeaf(x){
        world.addObjectsToArray(world.level.leaf, new Leaf(x))
    }

    /**
     * This function delest the leaf from the world level array
     */

    deleteLeaf(){
        world.deleteFirstObjectFromArray(world.level.leaf)
    }
}