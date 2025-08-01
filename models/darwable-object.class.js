class DrawableObject {
    x = 120;
    y = 312;
    img;
    height = 152;
    width = 84;
    imageCache = {};
    currentImage = 0;
    otherDirection = false;
    
    /**
     * This function calls the drawImage method from the Canva API
     * with the img src, x, y, width and height it can place the object on the canva
     * @param {class} ctx ctx stands for context
     */

    draw(ctx){
        if(ctx){
            ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
        }else{
        }
    }

    /**
     * This function was used for drawing frame around the objects 
     * to get better feedback while developing the collisions
     * @param {class} ctx ctx stands for contex
     */

    drawFrame(ctx){
        if(this instanceof Charakter || this instanceof Soul || this instanceof ShootingObject || this instanceof Endboss || this instanceof PickableObject || this instanceof AttackOniObject){
            ctx.lineWidth = "3";
            if(this instanceof AbilityObject || this instanceof AttackOniObject){
                ctx.strokeStyle = "red";
            }else{
                ctx.strokeStyle = "blue";
            }
            ctx.rect(this.x, this.y, this.width, this.height);
            ctx.stroke();
            ctx.beginPath();
        }
    }

    /**
     * This function loads the src in the param 
     * and uses the Image Method from the Javascript API
     * @param {src} path the src from the img
     */

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * This functions loads the whole array with the Image Method from the Javascript API
     * @param {array} arr array with src. from img
     */

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path
            this.imageCache[path] = img;
        });
    }
}