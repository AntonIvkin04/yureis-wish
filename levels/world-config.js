const setWorldConfig = function () {
    world.talismanCache = [];

    world.shot = [];
    world.ability = [];
    world.abilityWave = [];

    world.oniAttackCache = [];

    world.solidBackground = [];
    world.background = [];

    world.introMusic = new Audio('audio/intro.mp3')
    world.introMute = false;

    world.backgroundWind = new Audio('audio/wind1.wav')

    world.background_x = -2160;
    world.camera_x = 0;
    world.character_x = null;
    world.setCharacter_x = null;
    world.camera_on_forward = false;
    world.camera_on_backward = false;
    world.x_positon_middle = 360;
    world.staticCameraSwitch = false;

    world.bossAnimation = false;
    world.bossCameraPosition = 360;
    world.bossCameraPositionSet = false;
    world.bossCameraAninmationStart = false; 
   
    world.bossCameraAnimationEnd = false;
    world.bossFight = false;
    world.currentEnd = 0;

    world.encounterStarted = false;
    world.firstEncounter = false;
    world.secondEncounter = false;
    world.blinkTimeout = false;

    world.dialog = false;
    world.dialogEnd = false;
    world.dialogEnter = false;

    world.dialogYurei = false;
    world.dialogDuo = false;
    world.dialogHalfLifeOni = false;
    world.secondPhaseOni = false;
    world.dialogOni = false;

    world.firstDialogYurei = false;

    world.enterPress = false;
    
    world.restartText = false;
    world.restart = false;

    world.winnerText = false;
    world.winner = false;

    world.r = false;
    world.l = false;

    world.selectorEvent = false;
    world.gamestart = true;
};
