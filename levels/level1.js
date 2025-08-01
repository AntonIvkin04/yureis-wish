const level1Config = {
    cloud :  [
        new Cloud(2),
        new Cloud(2),
        new Cloud(2),
        new Cloud(3),
        new Cloud(3),
        new Cloud(3),
        new Cloud(4),
        new Cloud(4),
        new Cloud(4),
        new Cloud(5),
        new Cloud(5),
        new Cloud(5),
    ],
    leaves :     [
        new Leaf(360),
        new Leaf(360),
        new Leaf(360),
    ],
    souls:     {
        2: {soul: new Soul(740, 0, 0, true)},
        3: {soul: new Soul(1020, 0, 0, true)},
        4: {soul: new Soul(1400, 0, 0, true)},
        5: {soul: new Soul(1730, 0, 0, true)},
        8: {soul: new Soul(1850, 1, 0, true)},
        6: {soul: new Soul(2050, 0, 0, true)},
        7: {soul: new Soul(2400, 1, 0, true)},
        9: {soul: new Soul(2800, 0, 0, true)},
    },
    endboss : new Endboss(),
    encounter : {
        first : new Encounter('dialogYurei','firstEncounter'),
        halfLifeOni : new Encounter('dialogHalfLifeOni','secondEncounter'),
    },
    dialogEnter : new DialogEnter(),
    dialog : {
        dialogBubble : new DialogBubble(),
        yureiFirstDialog : new soloDialog(
            [   'Wo bin ich hier?',
                'Was mach ich hier?',
                'Ich muss zurück!!'
            ],
            'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
            'firstDialogYurei'
        ),
        yureiDialog: new soloDialog([   
            'Irgendetwas stimmt hier nicht... \nJemand hindert mich an die obere Welt \nzu gelangen',      
            'Kann es etwa sein!? \n'
                                    ], 
        'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
        'dialogYurei'),

        yureioniDialog : new duoDialog(
            [   
                'YUREI! \nNiemals lass ich dich durch!',
                'Nur über meine Leiche Yurei. \nDas Tor beschütze ich mit meinem Leben', 
                'Dann werden wir Kämpfen!' 
            ],
            'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_normal.png',
            [
                'Oni... \nDu wirst mich durchlassen, ob du willst \noder nicht!',
                'Dann musst du wohl sterben... \nIch muss was wieder gut machen.',
            ],
            'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
            'dialogDuo'
        ),
        oniDialog : new soloDialog([
            'YUREI! \nDu wirst das bereuen!',
            'Torai wird dich erwarten...\nMach dich auf etwas gefasst!'
        ],
        'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_dead.png',
        'dialogOni'),

        dialogHalfLifeOni : new soloDialog([
            'Jetzt wirst du erst meine \nwahre Kraft kennelernen!',
            'Du hast es diesesmal \nzu weit getrieben Yurei...'
        ],
        'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_normal.png',
        'dialogHalfLifeOni'),
    },
    pickableObject : [
        new PickableObject(300),
        new PickableObject(740),
        new PickableObject(1020),
        new PickableObject(1400),
        new PickableObject(1730),
        new PickableObject(2050),
        new PickableObject(2400),
    ]
}

const level1 = new Level(level1Config.cloud, level1Config.leaves, level1Config.souls, level1Config.endboss, level1Config.encounter, level1Config.dialogEnter, level1Config.dialog, level1Config.pickableObject)

const initNewLevel = function pushNewLevel(){
    level1Config.cloud = [
        new Cloud(2),
        new Cloud(2),
        new Cloud(2),
        new Cloud(3),
        new Cloud(3),
        new Cloud(3),
        new Cloud(4),
        new Cloud(4),
        new Cloud(4),
        new Cloud(5),
        new Cloud(5),
        new Cloud(5),
    ];

    level1Config.leaves = [
        new Leaf(360),
        new Leaf(360),
        new Leaf(360),
    ];

    level1Config.souls = {
        2: {soul: new Soul(740, 0, 0, true)},
        3: {soul: new Soul(1020, 0, 0, true)},
        4: {soul: new Soul(1400, 0, 0, true)},
        5: {soul: new Soul(1730, 0, 0, true)},
        8: {soul: new Soul(1850, 1, 0, true)},
        6: {soul: new Soul(2050, 0, 0, true)},
        7: {soul: new Soul(2400, 1, 0, true)},
        9: {soul: new Soul(2800, 0, 0, true)},
    };

    level1Config.endboss =  new Endboss(),

    level1Config.encounter = {
        first : new Encounter('dialogYurei','firstEncounter'),
        halfLifeOni : new Encounter('dialogHalfLifeOni','secondEncounter'),
    };

    level1Config.dialogEnter = new DialogEnter();

    level1Config.dialog = {
        dialogBubble : new DialogBubble(),
        yureiFirstDialog : new soloDialog(
            [   'Wo bin ich hier?',
                'Was mach ich hier?',
                'Ich muss zurück!!'
            ],
            'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
            'firstDialogYurei'
        ),
        yureiDialog: new soloDialog([   
            'Irgendetwas stimmt hier nicht... \nJemand hindert mich an die obere Welt \nzu gelangen',      
            'Kann es etwa sein!? \n'
                                    ], 
        'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
        'dialogYurei'),

        yureioniDialog : new duoDialog(
            [   
                'YUREI! \nNiemals lass ich dich durch!',
                'Nur über meine Leiche Yurei. \nDas Tor beschütze ich mit meinem Leben', 
                'Dann werden wir Kämpfen!' 
            ],
            'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_normal.png',
            [
                'Oni... \nDu wirst mich durchlassen, ob du willst \noder nicht!',
                'Dann musst du wohl sterben... \nIch muss was wieder gut machen.',
            ],
            'img/dialog_assets/dialog_box/dialog_box_yurei/dialog_box_yurei_normal.png',
            'dialogDuo'
        ),
        oniDialog : new soloDialog([
            'YUREI! \nDu wirst das bereuen!',
            'Torai wird dich erwarten...\nMach dich auf etwas gefasst!'
        ],
        'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_dead.png',
        'dialogOni'),

        dialogHalfLifeOni : new soloDialog([
            'Jetzt wirst du erst meine \nwahre Kraft kennelernen!',
            'Du hast es diesesmal \nzu weit getrieben Yurei...'
        ],
        'img/dialog_assets/dialog_box/dialog_box_oni/dialog_box_oni_normal.png',
        'dialogHalfLifeOni'),
    }
    
    level1Config.pickableObject = [
        new PickableObject(300),
        new PickableObject(740),
        new PickableObject(1020),
        new PickableObject(1400),
        new PickableObject(1730),
        new PickableObject(2050),
        new PickableObject(2400),
    ];

}
