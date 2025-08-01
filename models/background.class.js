class Background extends MoveableObject{
    x = 0
    y = 0
    height = 480;
    width = 720;

    /**
     * The constructor loads the image depending on the given index 
     * and sets the position depending on the given positon
     * @param {number} i 
     * @param {number} x 
     */
    constructor(i, x){
            super().loadImage(`img/background/${i}.png`)
            this.x = x
    }   

}