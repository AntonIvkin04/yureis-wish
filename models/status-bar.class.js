class StatusBar extends DrawableObject {

    IMAGES = [
        'img/ui/hp-bar/HP Dead.png',
        'img/ui/hp-bar/HP 10.png',
        'img/ui/hp-bar/HP 20.png',
        'img/ui/hp-bar/HP 30.png',
        'img/ui/hp-bar/HP 40.png',
        'img/ui/hp-bar/HP 50.png',
        'img/ui/hp-bar/HP 60.png',
        'img/ui/hp-bar/HP 70.png',
        'img/ui/hp-bar/HP 80.png',
        'img/ui/hp-bar/HP 90.png',
        'img/ui/hp-bar/Full HP.png'
    ]
    
    width = 188;
    height = 32;
    y = 40
    x = 20;

    percentage = 100;

    constructor(){
        super().loadImages(this.IMAGES);
    }

    /**
     * This function shows the image index depending on the percentage number
     * which got calcuated 
     * @param {number} percentage 
     */

    setPercentage(percentage){
        this.percentage = percentage
        let path = this.IMAGES[this.resolveImageIndex(percentage)];
        this.img = this.imageCache[path]
    }

    /**
     * The index gets calcuated here
     * @param {number} percentage 
     * @returns 
     */

    resolveImageIndex(percentage){
       return percentage / 10
    }

}

class RessourceBar extends DrawableObject {
    width = 188;
    height = 31;

    y = 80
    x = 20;

    IMAGES = [
        'img/ui/resssource-bar/res-bar-0.png',
        'img/ui/resssource-bar/res-bar-1.png',
        'img/ui/resssource-bar/res-bar-2.png',
        'img/ui/resssource-bar/res-bar-3.png',
        'img/ui/resssource-bar/res-bar-4.png',
        'img/ui/resssource-bar/res-bar-5.png',
        'img/ui/resssource-bar/res-bar-6.png',
        'img/ui/resssource-bar/res-bar-7.png',
        'img/ui/resssource-bar/res-bar-8.png',
        'img/ui/resssource-bar/res-bar-9.png',
        'img/ui/resssource-bar/res-bar-10.png',
    ]

    constructor(){
        super().loadImages(this.IMAGES)
    }

    /**
     * This function shows the image index depending on the percentage number
     * which got calcuated 
     * @param {number} percentage 
     */

    setPercentage(percentage){
        this.percentage = percentage
        let path = this.IMAGES[this.resolveImageIndex(percentage)];
        this.img = this.imageCache[path]
    }

    /**
     * The index gets calcuated here
     * @param {number} percentage 
     * @returns 
     */
    
    resolveImageIndex(percentage){
        return percentage / 10
     }
 
}

class TalismanBar extends DrawableObject {
    width = 32;
    height = 32;
    y = 120

    amount = 0;
    
    IMAGE = 'img/talisman/talsiman.png'
    
    constructor(){
        super().loadImage(this.IMAGE)
    }
}

class TalismanIndicator extends DrawableObject {

    IMAGE = 'img/talisman/talisman-indikatior.png'
    y = 367;
    world;
    width = 29;
    height = 18;

    constructor(x, world){
        super().loadImage(this.IMAGE)
        this.world = world;
        this.x = x + this.world.character.width / 2;
        this.animate()
    }

    /**
     * This function plays the talsiman indicator animation
     * direclty after it got added in the array 
     * this happens when the character is pikcing up a talsiman
     */

    animate(){
        const interval = setInterval(() => {
            this.y -= 0.5
            if(this.y <= 255){
                clearInterval(interval)
                this.world.deleteFirstObjectFromArray(this.world.talismanCache)
            }
        })
    }
}

class EnemieStatusBar extends DrawableObject {
    y = 292;
    width = 54;
    height = 4;
    i = 5;

    IMAGES = [
        'img/enemie_soul_movment/hp-bar/hp-0.png',
        'img/enemie_soul_movment/hp-bar/hp-1.png',
        'img/enemie_soul_movment/hp-bar/hp-2.png',
        'img/enemie_soul_movment/hp-bar/hp-3.png',
        'img/enemie_soul_movment/hp-bar/hp-4.png',
        'img/enemie_soul_movment/hp-bar/hp-5.png'
    ]

    constructor(){
        super().loadImages(this.IMAGES)
    }

    /**
     * 
     * @param {number} i 
     */
     setPercentage(i){
         let path = this.IMAGES[i];
          this.img = this.imageCache[path]
     }
    
}

class BossStatusBar extends DrawableObject {
    y = 292;
    width = 54;
    height = 4;
    i = 5;

    IMAGES = [
        'img/enemie_oni_combat/hp-bar/hp-0.png',
        'img/enemie_oni_combat/hp-bar/hp-1.png',
        'img/enemie_oni_combat/hp-bar/hp-2.png',
        'img/enemie_oni_combat/hp-bar/hp-3.png',
        'img/enemie_oni_combat/hp-bar/hp-4.png',
        'img/enemie_oni_combat/hp-bar/hp-5.png',
        'img/enemie_oni_combat/hp-bar/hp-6.png',
        'img/enemie_oni_combat/hp-bar/hp-7.png',
        'img/enemie_oni_combat/hp-bar/hp-8.png',
        'img/enemie_oni_combat/hp-bar/hp-9.png',
        'img/enemie_oni_combat/hp-bar/hp-10.png',
        'img/enemie_oni_combat/hp-bar/hp-11.png',
        'img/enemie_oni_combat/hp-bar/hp-12.png',
        'img/enemie_oni_combat/hp-bar/hp-13.png',
        'img/enemie_oni_combat/hp-bar/hp-14.png',
        'img/enemie_oni_combat/hp-bar/hp-15.png',
        'img/enemie_oni_combat/hp-bar/hp-16.png',
        'img/enemie_oni_combat/hp-bar/hp-17.png',
        'img/enemie_oni_combat/hp-bar/hp-18.png',
        'img/enemie_oni_combat/hp-bar/hp-19.png',
        'img/enemie_oni_combat/hp-bar/hp-20.png'
    ]

    constructor(){
        super().loadImages(this.IMAGES)
    }

    /**
     * 
     * @param {number} i 
     */
    setPercentage(i){
        let path = this.IMAGES[i];
        this.img = this.imageCache[path]
    }
    
}
