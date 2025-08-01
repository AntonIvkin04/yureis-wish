class Moon extends MoveableObject{
    width = 720;
    height = 480;
    x = 55;
    y = 100;
    world;
    moon_x;

    /**
     * This function loads the moon
     */

    constructor(){
        super().loadImage('img/background/moon.png')
    };
}
