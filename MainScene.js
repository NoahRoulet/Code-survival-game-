import Player from './Player.js';

import Resource from './Resource.js';

export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
    }

    preload() {
        Player.preload(this);
        Resource.preload(this);
        this.load.image('tiles', 'assets/images/RPG Nature Tileset.png');
        this.load.tilemapTiledJSON('map','assets/images/map.json');
        this.load.atlas('resources', 'assets/images/resources.png','assets/images/resources_atlas.json');
    }

    create() {
        console.log("Création");
        const map = this.make.tilemap({key:'map'});
        this.map = map;
        const tileset = map.addTilesetImage('RPG Nature Tileset', 'tiles');
        const layer1 = map.createLayer('Calque de Tuiles 1', tileset, 0, 0);
        const layer2 = map.createLayer('Calque de Tuiles 2', tileset, 0, 0);

// Activer le collisionneur des tuiles qui possèdent une propriété collides à true 
        layer1.setCollisionByProperty({collides:true});
        // Convertir de layer1 (ajoute la matière pour réaliser la collision)
        this.matter.world.convertTilemapLayer(layer1);


        // Crée un sprite Matter avec position et texture
        this.player = new Player({scene:this, x:200, y:300, texture:'link', frame:'link_idle_down_1'});

        // Initialisation des touches (Z, Q, S, D)
        this.player.inputKeys = this.input.keyboard.addKeys({
            up:Phaser.Input.Keyboard.KeyCodes.Z,
            down:Phaser.Input.Keyboard.KeyCodes.S,
            left:Phaser.Input.Keyboard.KeyCodes.Q,
            right:Phaser.Input.Keyboard.KeyCodes.D,


            
        });

        this.player.setFixedRotation();
        this.map.getObjectLayer('Resources').objects.forEach(resource => { let resourceItem = new Resource({scene:this, resource});});
    }

update() {
        this.player.update();
    }
    }
    
