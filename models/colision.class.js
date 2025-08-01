class Collision {


        world;

        /**
     * Checks collision with enemies and character, this checks if the enemie walks into the character
     */

        checkCollisionsEnemiesWithCharacter(){
            Object.values(this.world.level.enemies).forEach((e) => {
                if (this.world.character.isColliding(e.soul)) {
                    if (!e.soul.isCollided && !e.soul.dead && !this.world.character.isScreaming && !this.world.character.isDead) {
                        this.world.character.setIsHurt()
                        e.soul.isCollided = true;
                        e.soul.energy = 0;
                    }
                }
                this.checkCollisionsAbilityWithEnemie(e)
            })
        }
    
        /**
         * This function checks if ability hits the enemie
         * @param {values} e 
         */
    
        checkCollisionsAbilityWithEnemie(e){
            this.world.ability.forEach((a) => {
                if (a.isColliding(e.soul)) {
                    if (!e.soul.isPushed && !e.soul.dead){
                        this.world.pushSound.play()
                        this.world.pushSound.volume = 0.25;
                        e.soul.speedY = -10;
                        e.soul.energy -= 1;
                        if(e.soul.energy > 0){
                            this.world.playSoulDamagedSound(Math.random());
                        }
                        e.soul.hpStatus.setPercentage(e.soul.energy)
                        e.soul.isHitted = true;
                        e.soul.pushFromScream()
                        e.soul.isPushed = true;
                    }
                }
            })
        }
    
        /**
         * Checks collisions with the shot object
         */
        checkCollisionsShot(){
            this.world.shot.forEach(p => {
                if (this.world.level.endboss.isColliding(p) && !this.world.secondPhaseOni) {
                    this.world.level.endboss.energy -= 1;
                    this.world.level.endboss.isHitted = true;
                    p.isDeleted = true;
                    if (this.world.level.endboss.energy >= 0) {
                        this.world.deleteFirstObjectFromArray(this.world.shot)
                    }
                }
                this.checkShootWithEnemy(p)
            });
        }
    
        /**
         * Checks if the shot hits the enemy
         * @param {values} p 
         */
    
        checkShootWithEnemy(p){
            Object.values(this.world.level.enemies).forEach((e) => {
                if (p.isColliding(e.soul)) {
                    e.soul.energy -= 1;
                    if(e.soul.energy > 0){
                        this.world.playSoulDamagedSound(Math.random());
                    }
                    e.soul.hpStatus.setPercentage(e.soul.energy)
                    e.soul.isHitted = true;
                    p.isDeleted = true;
                    this.world.deleteFirstObjectFromArray(this.world.shot)
                }
            })
        }
    
        /**
        * checks collision when talisman gets picked up
        */
        checkCollisionsTalismanPickUp(){
            this.world.level.talisman.forEach(t => {
                if (this.world.character.isColliding(t) && !this.world.character.isShooting && !this.world.character.isScreaming) {
                    if (!t.pickedUp) {
                        t.pickedUp = true;
                        t.animatePick();
                        this.world.talismanBar.amount += 1;
                    }
                }
            });
        }
    
        /**
        * Checks if oni attack collieds with character
        */
    
        checkCollisionsOnisHandAttack(){
            this.world.oniAttackCache.forEach(a => {
                if (this.world.level.endboss.isColliding(this.world.character)) {
    
                    if (this.world.level.endboss.otherDirection && !this.world.level.endboss.directionSet) {
                        this.world.level.endboss.directionSet = true;
                        this.world.level.endboss.collidingL = true;
                    }
    
                    if (!this.world.level.endboss.otherDirection && !this.world.level.endboss.directionSet) {
                        this.world.level.endboss.directionSet = true;
                        this.world.level.endboss.collidingR = true;
                    }
    
                }
                if (a.isColliding(this.world.character) && this.world.level.endboss.attack && !this.world.character.hitFromOni && !this.world.character.untouchable) {
                    this.world.level.endboss.hit = true;
                    this.world.character.hitFromOni = true;
                    this.world.character.setIsHurt()
                }
            });
        }
    
        /**
        * Checks if ability hits the oni for pushed
        */
       
        checkCollisionsAbilityOnOni(){
            this.world.ability.forEach(a => {
                if (a.isColliding(this.world.level.endboss) && !this.world.secondPhaseOni) {
                    if (!this.world.level.endboss.isPushed) {
                        this.world.pushSound.play()
                        this.world.pushSound.volume = 0.25;
                        this.world.level.endboss.isPushed = true;
                        this.world.level.endboss.speedY = -8
                        this.world.level.endboss.checkPush();
                    }
                }
            });
        }
}