class MoreDialog {
    world;

    /**
     * shows the dialog text, it also splits the text
     * @param {string} text 
     * @param {number} lineHeight 
     */

    showDialogText(text, lineHeight) {
        const lines = text.split("\n");
        lines.forEach((line, index) => {
            this.world.ctx.font = "21px DialogFont";
            this.world.ctx.fillStyle = "white";
            this.world.ctx.fillText(line, this.world.x_positon_middle - 340 / 2, 100 + index * lineHeight);
        })
    }

    /**
     * this shows the solo yurei dialog 
     * @param {values} currentDialog 
     */

    soloDialogYurei(currentDialog) {
        this.world.addObjectsToMap(this.world.level.leaf);
        this.world.level.dialog.dialogBubble.x = this.world.character_x + 15
        this.world.level.dialog[currentDialog].x = this.world.x_positon_middle - 360 + 35
        this.world.addToMap(this.world.level.dialog[currentDialog]);
        this.world.addToMap(this.world.level.dialog.dialogBubble);
        this.showDialogText(this.world.level.dialog[currentDialog].currentText, 21)
    }

    /**
     * This shows the other solo dialog
     * @param {values} currentDialog 
     */

    soloDialog(currentDialog) {
        this.world.addObjectsToMap(this.world.level.leaf);
        this.world.level.dialog[currentDialog].x = this.world.x_positon_middle - 360 + 35
        this.world.addToMap(this.world.level.dialog[currentDialog]);
        this.showDialogText(this.world.level.dialog[currentDialog].currentText, 21)
    }

    /**
     * This function starst the encounter when the character is over the position
     * @param {values} encounterVariable 
     * @param {values} encounter 
     * @param {number} position 
     * @param {number} positonOtherDirection 
     * @param {boolean} otherDirection 
     */

    encounterFunction(encounterVariable, encounter, position, positonOtherDirection, otherDirection) {
        if (this.world[encounterVariable]) {
            if (![otherDirection]) {
                this.world.level.encounter[encounter].x = position
            } else {
                this.world.level.encounter[encounter].x = positonOtherDirection
            }
            this.world.addToMap(this.world.level.encounter[encounter]);
            if (!this.world.blinkTimeout) {
                setTimeout(() => {
                    this.world.level.encounter[encounter].isBlinking = true;
                }, 1000)
                this.world.blinkTimeout = true;
            }
        }
    }

    /**
     * This functions shows the duo dialog beteween oni und yurei 
     */

    duoDialog() {
        this.world.addObjectsToMap(this.world.level.leaf);
        if (this.world.level.dialog.yureioniDialog.currentDialog === 0) {
            this.world.level.dialog.dialogBubble.x = this.world.level.endboss.x
        }
        if (this.world.level.dialog.yureioniDialog.currentDialog === 1) {
            this.world.level.dialog.dialogBubble.x = this.world.character_x + 15
        }
        this.world.level.dialog.yureioniDialog.x = this.world.x_positon_middle - 360 + 35
        this.world.addToMap(this.world.level.dialog.yureioniDialog);
        this.world.addToMap(this.world.level.dialog.dialogBubble);
        this.showDialogText(this.world.level.dialog.yureioniDialog.currentText, 21)
    }

    /**
       * Check when Solo dialog Yurei
       */

    checkWhenSoloDialogYurei() {
        if (this.world.firstDialogYurei) {
            this.soloDialogYurei('yureiFirstDialog')
        }
    }

    /**
     * Check when dialog Solo Oni starts
     */

    checkWhenSoloDialogOni() {
        if (this.world.dialogOni) {
            this.soloDialog('oniDialog')
        }
    }

    /**
     * Check dialog half life oni event
     */

    checkSoloDialogHalfLifeOni() {
        if (this.world.dialogHalfLifeOni) {
            this.soloDialog('dialogHalfLifeOni')
        }
    }

    /**
     * Check dialog Yurei 
     */

    checkDialogYurei() {
        if (this.world.dialogYurei) {
            this.soloDialogYurei('yureiDialog')
        } else {
            this.world.addObjectsToMap(this.world.level.leaf);
        }
    }

    /**
     * check dialog Duo
     */

    checkDialogDuo() {
        if (this.world.dialogDuo) {
            this.duoDialog()
        }
    }


    /**
     * check when dialog enter
     */

    checkWhenDialogEnter() {
        if (this.world.dialogEnter) {
            this.world.enterPress = true;
            this.world.level.dialogEnter.x = this.world.x_positon_middle - 360 + 655;
            this.world.addToMap(this.world.level.dialogEnter)
        } else {
            this.world.enterPress = false;
        }
    }

    /**
 * This function checks when the boss animation starts
 */

    bossAnimationHandling() {
        if (this.world.character_x >= 2860 && !this.world.bossFight) {
            this.world.animationStartBoss()
            if (!this.world.encounterStarted) {
                this.world.firstEncounter = true;
                this.world.encounterStarted = true;
            }
        }
    }

    /**
* show Ui
*/

    checkShowUi() {
        if (!this.world.dialog) {
            this.world.showUi()
        }
    }



}