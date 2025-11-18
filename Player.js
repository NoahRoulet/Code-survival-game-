export default class Player extends Phaser.Physics.Matter.Sprite  {

    constructor(data) {
        // Récupération des paramètres passés lors de la création du perso 
        let{scene, x, y, texture, frame} = data;
        //Appel du constructeur "parent" (celui de la classe Sprite)
        super(scene.matter.world, x, y, texture, frame);
        // Redimensionner le perso à 25% de sa taille d'origine 
        this.setScale(0.25);
        // ajoute le(s) sprite(s) à la scène 
        this.scene.add.existing(this);

        this.spriteWeapon = new Phaser.GameObjects.Sprite(this.scene,50,50,'items',162);
        this.spriteWeapon.setOrigin(0.25, 0.75);
        this.spriteWeapon.setScale(1);
        this.scene.add.existing(this.spriteWeapon);

        this.direction = "down" // Au départ, le perso regarde vers le bas 
        this.state = "idle"; // Au départ, le perso est a l'état repos 

        const {Body, Bodies} = Phaser.Physics.Matter.Matter;
        let playerCollider = Bodies.circle(this.x,this.y, 12, {isSensor:false, label:'player'});
        let playerSensor = Bodies.circle(this.x,this.y, 24, {isSensor:true, label:'playerSensor'});
        const compoundBody = Body.create({
            parts: [playerCollider, playerSensor],
            frictionAir: 0.35,
        });

        this.setExistingBody(compoundBody)
    }

    static preload(scene) {
        scene.load.atlas('link','../assets/images/zelda/atlas_anim/link.png','../assets/images/zelda/atlas_anim/link_atlas.json');
        scene.load.animation('link_anim','../assets/images/zelda/atlas_anim/link_anim.json');
        scene.load.spritesheet('items', 'assets/images/items.png',{frameWidth:32, frameHeight:32});
    }

    create() {
        // Affiche le joueur dans la fenêtre 
        
    }
// Récupérer la vitesse du perso (getter)
    get velocity(){
        return this.body.velocity;
    }

    weaponRotate() {
        let pointer = this.scene.input.activePointer;
        if(pointer.isDown) {
            this.weaponRotation += 6;
        } else {
            this.weaponRotation = -90;
        }
        if(100<this.weaponRotation) {
            this.weaponRotation = -90;
        }
        this.spriteWeapon.setAngle(this.weaponRotation);
    }

    update() {
        const speed = 3.4;

        let playerVelocity = new Phaser.Math.Vector2();

        if(this.inputKeys.left.isDown) {
            playerVelocity.x = -1;
            this.direction = "left";
        } else if(this.inputKeys.right.isDown) {
            playerVelocity.x = +1;
            this.direction = "right";
        } else if(this.inputKeys.up.isDown) {
            playerVelocity.y = -1;
            this.direction = "up";
        } else if(this.inputKeys.down.isDown) {
            playerVelocity.y = +1;
            this.direction = "down";
        }
        this.anims.play('link_'+ this.state + '_' + this.direction,true);
        console.log("Etat : " + this.stae);

        playerVelocity.normalize();
        playerVelocity.scale(speed);
        this.setVelocity(playerVelocity.x, playerVelocity.y);

        if(Math.abs(this.velocity.x)>0.1 || Math.abs(this.velocity.y)>0.1) {
            this.state = "walk";
        } else {
            this.state = "idle";
        }

        this.spriteWeapon.setPosition(this.x, this.y);
        this.weaponRotate();

    }
}