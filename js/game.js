let canvas;
let world;
let keyboard = new Keyboard();

let keyPressed = {};

let muteSwitch = false;

/**
 * This function starts the canva aswell checks if the user muted the canvas
 */

function init(){
    canvas = document.getElementById('canvas');
    world = new World(canvas, keyboard);
    checkMute();
};

/**
 * This function checks if the user is in portrait mode 
 * if it is in portrait mode it will display the reminder to switch to landscape mode
 */

function checkOrientation() {
    let isPortrait = window.matchMedia("(orientation: portrait)").matches;
    
    if (isPortrait) {
        document.getElementById('orientation').classList.remove('display-none');
        document.getElementById('game').classList.add('display-none');

    } else {
        document.getElementById('orientation').classList.add('display-none');
        document.getElementById('game').classList.remove('display-none');
       
    }
}

/**
 * eventListner to check the orientation
 */

window.addEventListener("resize", checkOrientation);
window.addEventListener("orientationchange", checkOrientation);
document.addEventListener("DOMContentLoaded", checkOrientation);

/**
 * This function simulate a keypress for the buttons on mobile version
 * @param {values} key 
 */

function simulateKeyPress(key) {
    let keydownEvent = new KeyboardEvent("keydown", {
        key: key,
        code: key,
        keyCode: key.charCodeAt(0),
        which: key.charCodeAt(0),
        bubbles: true 
    });


    let keyupEvent = new KeyboardEvent("keyup", {
        key: key,
        code: key,
        keyCode: key.charCodeAt(0),
        which: key.charCodeAt(0),
        bubbles: true
    });

    document.dispatchEvent(keydownEvent); 
    setTimeout(() => document.dispatchEvent(keyupEvent), 100); 
}

/**
 * This function is for touch screen with a string it checks what 
 * action its going to do
 * @param {string} button 
 */

function touchStart(button){
    if(button == 'right'){
        keyboard.RIGHT = true;
        keyboard.UP = true;
    }

    if(button == 'left'){
        keyboard.LEFT = true;
        keyboard.DOWN = true;
    }
}

/**
 * It changes the value to false after the touch ended
 * @param {string} button 
 */

function touchEnd(button){
    if(button == 'right'){
        keyboard.RIGHT = false;
        keyboard.UP = false;
    }

    if(button == 'left'){
        keyboard.LEFT = false;
        keyboard.DOWN = false;
    }
}

/**
 * for the action keys that can only be pressed once and cant be 
 * hold it calls the simulatekeypress with the difiend the key
 * @param {string} button 
 */

function actionButton(button){

    if(button == 'shockwave'){
        simulateKeyPress(" ");
    }

    if(button == 'shoot'){
        if(world.enterPress){
            keyboard.ENTER = true;
        }else{
            simulateKeyPress("q");
        }
    }
}

/**
 * This function checks if its muted or not
 * with the value from the local storage
 */

function checkMute(){
   let currentMuteStatus = JSON.parse(localStorage.getItem('muteStatus'))
   if(currentMuteStatus){
    muteTrue()
   }else{
    muteFalse()
   }
}

/**
 * This functions calls the mute function 
 */

function mute(){
    if(muteSwitch){
        muteFalse();
    }else{
        muteTrue();
    }
}

/**
 * mutes the selectore and backwind
 * @param {boolean} f 
 */

function muteSelecteSound(f){
    world.selector.selecteSound.muted = f;
    world.backgroundWind.muted = f;
}

/**
 * mutes the push sound
 * @param {boolean} f 
 */

function mutePushSound(f){
    world.pushSound.muted = f;
}

/**
 * mutes the soul dmg sound
 * @param {boolean} f 
 */

function soulSound(f){
    world.souldDamaged1.muted = f;
    world.souldDamaged2.muted = f;
}

/**
 * mutes the character sounds
 * @param {boolean} f 
 */

function characterSound(f){
    world.character.screamSound.muted = f;
    world.character.yureiHurtSound1.muted = f;
    world.character.yureiHurtSound2.muted = f;
    world.character.yureisDeathSound.muted = f;
}

/**
 * mutes the talisma sounds
 * @param {boolean} f 
 */

function talismaSound(f){
    world.level.talisman.forEach(e => {
        e.pickUpSound.muted = f;
    });
}

/**
 * this is an interval which mutes the sounds even for objects
 * which comes later to game like the wave on the half life event
 * @param {boolean} f 
 * @param {boolean} c 
 */

function soulSoundInterval(f, c){
    setInterval(() =>{
        if(c  ? !muteSwitch : muteSwitch){
            Object.values(world.level.enemies).forEach((e) =>{
                e.soul.approachingSoundWalker.muted = f;
                e.soul.stepsoundsWalker.muted = f;
                e.soul.approachingSoundRunner.muted = f;
                e.soul.stepsoundsRunner.muted = f;
                e.soul.dieSound.muted = f;
            });

            world.shot.forEach((e) =>{
                e.shootSound.muted = f;
            })
        }
    })
}

/**
 * This function mutes the endboss 
 * @param {boolean} f 
 */

function endBossSound(f){
    world.level.endboss.stepSoundsBoss.muted = f;
    world.level.endboss.punchSoundBoss.muted = f;
    world.level.endboss.dieSoundBoss.muted = f;
}

/**
 * This function mutes the intro music
 * @param {boolean} f 
 */

function muteIntroMusic(f){
    if(!world.introMute){
        world.introMusic.muted = f;
    } 
}

/**
 * This function unmute the sounds and calls all the needed function
 */

function muteFalse(){
    muteSwitch = false;
    localStorage.setItem('muteStatus', JSON.stringify(false));
    document.getElementById('mute').src = 'img/ui/icon-top/high-volume.png'
    muteSelecteSound(false)
    mutePushSound(false)
    soulSound(false)
    characterSound(false)
    talismaSound(false)
    soulSoundInterval(false, true)
    endBossSound(false)
    muteIntroMusic(false)
}

/**
 * This function mutes the sounds and calls all the needed function
 */

function muteTrue(){
    muteSwitch = true;
    document.getElementById('mute').src = 'img/ui/icon-top/mute.png'
    localStorage.setItem('muteStatus', JSON.stringify(true));
    muteSelecteSound(true)
    mutePushSound(true)
    soulSound(true)
    characterSound(true)
    talismaSound(true)
    soulSoundInterval(true, false)
    endBossSound(true)
    muteIntroMusic(true)
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function walkingLeft(e, bo){
    if(e.key == 'a'){
        keyboard.LEFT = bo;
    }
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function walkingRight(e, bo){
    if(e.key == 'd'){
        keyboard.RIGHT = bo;
    }
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function useSpaceBar(e, bo){
    if(e.key == ' '){
        keyboard.SPACE = bo;
    }
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function keyUp(e, bo){
    if(e.keyCode == 38){
        keyboard.UP = bo;
        if(world.selector.selecteMore){
            world.selector.selecteSound.play();
            world.selector.selecteSound.volume = 0.25;
        }
    }

}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function keyDown(e, bo){
    if(e.keyCode == 40){
        keyboard.DOWN = bo;
        if(world.selector.selecteMore){
            world.selector.selecteSound.play();
            world.selector.selecteSound.volume = 0.25;
        }
    }
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function keyShoot(e, bo){
    if(e.key == 'q'){
        if(!keyPressed[e.key]){
            keyPressed[e.key] = bo;
            keyboard.ATTACK = bo;
        } 
    }
}

/**
 * This function changes the value from the pressed key
 * @param {key} e 
 * @param {boolean} bo 
 */

function keySpace(e, bo){
    if(e.key == ' '){
        if(!keyPressed[e.key]){
            keyPressed[e.key] = bo;
            if(world.character.ressource == 100){
                keyboard.ABILITY = bo;
            }
        } 
    }
}

/**
 * this event listener listens to keydown action
 */

document.addEventListener("keydown", (e) => {
    walkingLeft(e, true)
    walkingRight(e, true)
    useSpaceBar(e, true)
    keyUp(e, true)
    keyDown(e, true)
    keyShoot(e, true)
    keySpace(e, true)
})

/**
 * this event listener listens to keyup action
 */

document.addEventListener("keyup", (e) => {
    walkingLeft(e, false)
    walkingRight(e, false)

    if(e.key == 'q'){ 
        keyPressed[e.key] = false;
    }

    if(e.key == ' '){
        keyPressed[e.key] = false;
    }

    if(e.keyCode == 38){
        keyboard.UP = false;
    }

    if(e.keyCode == 40){
        keyboard.DOWN = false;
    }
})

/**
 * this event listener listens to keypress action
 */

document.addEventListener("keypress",(e) => {
    if(e.keyCode == 13 && world.enterPress){
        keyboard.ENTER = true;
        world.selector.selecteSound.play();
        world.selector.selecteSound.volume = 0.25;
    } 
} )

/**
 * This function toggles the impressum dialog
 */

function toggleImpressum(){
    document.getElementById('impressum').classList.toggle('display-none')
}