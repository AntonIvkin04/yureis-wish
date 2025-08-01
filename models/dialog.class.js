class DialogEnter extends DrawableObject {

    x = 655
    y = 400

    width = 32 * 1.5;
    height = 42 * 1.5;

    dialogEnter = [
        'img/dialog_assets/dialog_enter/dialog-enter.png',
        'img/dialog_assets/dialog_enter/dialog-enter-blank.png'
    ]

    otherDirection = false;

    constructor() {
        super().loadImage('img/dialog_assets/dialog_enter/dialog-enter-blank.png')
        this.loadImages(this.dialogEnter)
        this.animate(this.dialogEnter)
    }

    /**
     * This function animates the dialog enter button 
     * @param {Array} ImageArray current Image array
     */

    animate(ImageArray) {
        setInterval(() => {
            let i = this.currentImage % ImageArray.length;
            let path = ImageArray[i]
            this.img = this.imageCache[path]
            this.currentImage++;
        }, 1000 / 2)
    };
}

class DialogBubble extends DrawableObject {
    x;
    y = 250

    width = 64;
    height = 64;

    otherDirection = false;

    dialogBubble = [
        'img/dialog_assets/dialog_bubble/speechbubble-0.png',
        'img/dialog_assets/dialog_bubble/speechbubble-1.png',
        'img/dialog_assets/dialog_bubble/speechbubble-2.png',
        'img/dialog_assets/dialog_bubble/speechbubble-3.png',
    ]

    constructor() {
        super().loadImage(this.dialogBubble[0])
        this.loadImages(this.dialogBubble)
        this.animate(this.dialogBubble)
    }

    /**
     * This function animates the dialog bubble on the current speaking object head
     * @param {Array} ImageArray current Image Array
     */

    animate(ImageArray) {
        setInterval(() => {
            let i = this.currentImage % ImageArray.length;
            let path = ImageArray[i]
            this.img = this.imageCache[path]
            this.currentImage++;
        }, 1000 / 2)
    };


}

class soloDialog extends DrawableObject {
    width = 660
    height = 145

    world;

    i = 0;

    x = 35
    y = 75

    textArray;
    dialogBoxPath;
    currentText;

   startVariable;

    constructor(textArray, dialogBoxPath, startVariable){
        super().textArray = textArray;
        this.dialogBoxPath = dialogBoxPath;
        this.startVariable = startVariable;
        this.soloDialog()
    }

    /**
     * This function checks if the dialog variable is true 
     * and starts calls another functions wich starts the dialog
     * it changes the current text with the index
     */

    soloDialog(){
        this.loadImage(this.dialogBoxPath)
        const firstDialog = setInterval(() =>{
            this.currentText = this.textArray[this.i];
            setTimeout(() => {
                if(this.world){
                    if(this.world[this.startVariable]){
                        this.world.dialog = true;
                        clearInterval(firstDialog)
                        this.nextDialog()
                    }
                }
            }, 100)
        })
    }   

    /**
     * This function starts the next dialog, it checks if the enter button is pressed 
     * and procceds it will check the index and calls the first function again to repeate the process
     * until the index matches the lenght
     */

    nextDialog(){
        setTimeout(() =>{
            this.world.dialogEnter = true;
        }, 1000)

        const nextDialog = setInterval(() => {
            if(this.world.keyboard.ENTER && this.world[this.startVariable]){
                this.world.keyboard.ENTER = false;
                this.world.dialogEnter = false;
                this.i++;
                if(this.i >= this.textArray.length){
                    clearInterval(nextDialog)
                    this.closeDialog()
                    this.i = 0;
                }else{
                    clearInterval(nextDialog)
                    this.soloDialog()
                }  
            }
        })
    }

    /** 
    * This function closes the Dialog and set the variable 
    */

    closeDialog(){
        this.world[this.startVariable] = false;
        this.world.dialog  = false;
        if(this.world.bossAnimation){
            this.world.dialogEnd = true;
        }
    }

}

class duoDialog extends DrawableObject {
    width = 660
    height = 145

    world;

    i = 0;
    i2 = 0;
    ioverAll = 0; 

    x = 35
    y = 75

    textArray;
    dialogBoxPath;

    secondTextArray;
    secondDialogPath;

    secondCurrentText;
    currentText;

    startVariable;

    currentDialog;

    activeInterval = null;
    started = false;

    constructor(textArray, dialogBoxPath, secondTextArray, secondDialogPath, startVariable){
        super().textArray = textArray;
        this.dialogBoxPath = dialogBoxPath;
        this.secondTextArray = secondTextArray;
        this.secondDialogPath = secondDialogPath;
        this.startVariable = startVariable;
        this.duoDialog(this.textArray, this.dialogBoxPath, 0)
    }

    /**
     * This is a bit complexer, first it loads the dialog box from the current speaking object
     * then it checks which object is speaking with 0 and 1 and therefor it chose the different index
     * @param {array} currentArray 
     * @param {src} currentPath 
     * @param {number} currentDialog 
     */

    duoDialog(currentArray, currentPath, currentDialog){
        this.loadImage(currentPath)
        this.currentDialog = currentDialog;

        const firstDialog = setInterval(() =>{
             
            if(this.currentDialog === 0){
                this.currentText = currentArray[this.i]
            }
            
            if(this.currentDialog === 1){
                this.currentText = currentArray[this.i2]
            }

            setTimeout(() => {
                if(this.world){
                    if(this.world[this.startVariable] && !this.started){
                        this.world.dialog = true;
                        clearInterval(firstDialog)
                        this.started = true;
                        this.nextDialog(currentDialog)
                    }
                }
            }, 100)
        })
    };

    /**
     * This function just set the dialog enter to true
     * so the user can press enter 
     */

    setWorldEnterTrue(){
        setTimeout(() =>{
            this.world.dialogEnter = true;
        }, 1000)
    };

    /**
     * this is a mess but it still works 
     * i dont know how i got it working 
     * but as far as i understand, it first checks if the conversiation is over with @param {number} ioverAll 
     * then it checks which person is speaking to count the right index and calls the function back
     * to repeate the proccess
     * @param {number} currentDialog 
     */

    nextDialog(currentDialog){
        this.setWorldEnterTrue()
        const nextDialog = setInterval(() => {
            if(this.world.keyboard.ENTER){
                this.world.keyboard.ENTER = false;
                this.world.dialogEnter = false;
                this.ioverAll++;

                if(this.ioverAll >= this.textArray.length + this.secondTextArray.length){
                    clearInterval(nextDialog)
                    this.closeDialog()
                    this.i = 0;
                    this.i2 = 0;
                    this.ioverAll = 0;
                }

                if(currentDialog === 0){
                    clearInterval(nextDialog)
                    this.i++;
                    this.started = false;
                    this.duoDialog(this.secondTextArray, this.secondDialogPath, 1)
                }
                
                if(currentDialog === 1){
                    clearInterval(nextDialog)
                    this.i2++;
                    this.started = false;
                    this.duoDialog(this.textArray, this.dialogBoxPath, 0)
                }
                
            }
        })
    }

    /**
     * This function just closes the dialog, set a world border and many other variables
     */
    closeDialog(){
        this.world[this.startVariable] = false;
        if(this.world.bossAnimation){
            this.world.dialog = false;
            this.world.dialogEnd = true;
            this.world.bossAnimation = false;
            this.world.bossFight = true;
            this.world.currentEnd = 2830;
        }
    }
    
}