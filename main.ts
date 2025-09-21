namespace SpriteKind {
    export const GameNameeee = SpriteKind.create()
    export const Zombie = SpriteKind.create()
}
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 160
    export const ARCADE_SCREEN_HEIGHT = 120
}
// functions
function mainMenu () {
    scene.setBackgroundImage(assets.image`menuBackground`)
    gameName = sprites.create(assets.image`Game Name`, SpriteKind.GameNameeee)
    gameName.x = 85
    let myMenu = miniMenu.createMenu(
    miniMenu.createMenuItem("Start"),
    miniMenu.createMenuItem("Create Character"),
    miniMenu.createMenuItem("Settings")
    )
    myMenu.setFrame(assets.image`menuTheme`)
    myMenu.x = 80
    myMenu.y = 60
    myMenu.onButtonPressed(controller.A, function (selection, selectedIndex) {
        if (selectedIndex == 0) {
        	myMenu.close()
            save_menu(true)
        } else if (selectedIndex == 1) {
        	
        } else {
        	
            
        }
    })
}
function read_save(save:number){
        if (save == 1){

        }
        else if (save == 2){

        }
        else if (save == 3){

        }
}
function save_menu(fromMainMenu?:boolean){
    let myMenu = miniMenu.createMenu(miniMenu.createMenuItem("save 1"), miniMenu.createMenuItem("save 2"), miniMenu.createMenuItem("save 3"))
    myMenu.setFrame(assets.image`menuTheme`)
    myMenu.x = 80
    myMenu.y = 60

    myMenu.onButtonPressed(controller.A, function(selection: string, selectedIndex: number) {
       if(fromMainMenu==true){
        if(selectedIndex==0){
           save == 1
           myMenu.close()
           startOfGame()
        }
        else if(selectedIndex==1){
            save==2
            myMenu.close()
            startOfGame()
            
        }
        else {
            save==3
            myMenu.close()
            startOfGame()
        }
       }
       else {
           if (selectedIndex == 0) {
           }
           else if (selectedIndex == 1) {
           }
           else {
           }
       }
    })
    
}
function save_game(save:number){
        if (save==1){

        }
        else if (save==2){

        }
        else {

        }
}
function zombieStory(){
    if (player.game_class != "Citizen"){
    story.printCharacterText("Ahh, A " + player.game_class + " very noble", "God")
        archetype_bonuses()
        story.printCharacterText("You my friend have been chosen","God")
        story.printCharacterText("chosen to fight of the virus, the Zombies", "God")
        story.printCharacterText("They have been rampaging this world for centuries ", "God")
        story.printCharacterText("And centuries more if you dont come in and fight them", "God")
    }

    else if (player.game_class = "Citizen"){
        story.printCharacterText("You're a Citizen, Good god. You get no benefits from doing nothing fatass", "God")
        story.printCharacterText("Well, good luck to you and surviving", "God")
        archetype_bonuses()
    }

}
function archetype_bonuses(){
    if (player.game_class = "Knight"){
        player.armour = 10
        player.health = 80
        player.energy = 50
    }
    else if (player.game_class = "Mage"){
        player.armour = 0
        player.health = 120
        player.mana = 50
        player.energy = 150
    }
    else if (player.game_class = "Rouge") {
        player.armour = 5
        player.health = 90
        player.energy = 110
    }
    else if (player.game_class = "Archer") {
        player.armour = 3
        player.health = 110
        player.energy = 200
    }
    else if (player.game_class = "human") {
        player.armour = 0
        player.health = 100
        player.energy = 30
    }
}
function startOfGame(){
    color.FadeToBlack.startScreenEffect()
    pause(3500)
    color.clearFadeEffect()
    sprites.destroy(gameName)
    scene.setBackgroundImage(assets.image`blackScene`)
    player = new archetype(assets.image`myImage`)
    player.change_position_y(50)
    story.printCharacterText("This is your vessel", "God")
    story.printCharacterText("Whats your origins?", "God")
    player.chose_archetype()
    

    
}
function summonZombies(amountToSummon:number){
    for (let i = 0; i < amountToSummon;i++){
        zombie = new zombieKind()
        amountOfZombies.push(zombie)
        console.log(amountOfZombies.length)
        console.log(zombie.version)
    }
}
//classes
class character {

    sprite:Sprite
    health: number
    energy: number
    xp: number
    mana: number
    armour: number
    game_class: string
    name:String
    
    
    
    

    constructor(image:Image){
        this.sprite = sprites.create(assets.image`myImage`)
        controller.moveSprite(this.sprite)

    }
    change_position_x(x1:number){
        this.sprite.x = x1
    }
    change_position_y(y1: number) {
        this.sprite.y = y1
    }
}
class archetype extends character{
    constructor(image:Image){
    super(image)
    }


chose_archetype(){
        let myMenu2 = miniMenu.createMenu(miniMenu.createMenuItem("Knight"), 
                                         miniMenu.createMenuItem("Mage"), 
                                         miniMenu.createMenuItem("Rouge"),
                                         miniMenu.createMenuItem("Archer"),
                                         miniMenu.createMenuItem("Citizen"))
                                         myMenu2.setTitle("Chose your class")
                           myMenu2.setFrame(assets.image`MenuBackground`)
                           myMenu2.y = 60;
                           myMenu2.x = 52;
                        myMenu2.setDimensions(133, 92)
    myMenu2.onButtonPressed(controller.A, function(selection: string, selectedIndex: number) {
       if (selectedIndex == 0){
           this.game_class = selection
           myMenu2.close()
           zombieStory()

           
       }
       else if (selectedIndex == 1){
           this.game_class = selection
           myMenu2.close()
           zombieStory()

           
       }
       else if (selectedIndex == 2) {
           this.game_class = selection
           myMenu2.close()    
           zombieStory()

           
       } 
       else if (selectedIndex == 3) {
           this.game_class = selection
           myMenu2.close()
           zombieStory()

           
       }
       else {
           this.game_class = selection
           myMenu2.close()
           zombieStory()

       }
})}}

class zombieKind {
    health:number
    version:String
    damage:number
    sprite:Sprite
    armour:number
    hpArray: number[] = [10, 15, 20]
    
            
    

    constructor(){
    if (Math.percentChance(80)){
        this.sprite = sprites.create(assets.image`BasicZombie`,SpriteKind.Zombie)
    this.health = 5
    this.version = "basic"
    this.armour = 1

    }
    else if (Math.percentChance(30)) {
        this.sprite = sprites.create(assets.image`SpeedyZombie`, SpriteKind.Zombie)
        this.health = 5
        this.version = "speedy"
        this.armour = 1
    }
    else if (Math.percentChance(20)) {
        this.sprite = sprites.create(assets.image`ArmouredZombie`, SpriteKind.Zombie)
        this.health = 5
        this.version = "Armoured"
        this.armour = 5
    }
    else if (Math.percentChance(10)) {
        this.sprite = sprites.create(assets.image`ExplodingZombie`, SpriteKind.Zombie)
        this.health = 5
        this.version = "exploding"
        this.armour = 5
    }
    else if (Math.percentChance(0.002)) {
        this.sprite = sprites.create(assets.image`RevivingZombie`, SpriteKind.Zombie)
        this.health = 5
        this.version = "revive"
        this.armour = 5
    }
    else {
        this.sprite = sprites.create(assets.image`BasicZombie`, SpriteKind.Zombie)
        this.health = 5
        this.version = "basic"
        this.armour = 1
    }
}

    
    revive() {
        this.health = this.hpArray.removeAt(randint(0, this.hpArray.length - 1))
    }
    destroyMe(){
        sprites.destroy(this.sprite)
        console.log(this.sprite)
    }

}

//variables
let save: number
let gameName: Sprite
let player: archetype
let amountOfZombies: zombieKind[] = []
let round = 10
let zombie: zombieKind
player = new archetype(assets.image`myImage`)

//player = new archetype(assets.image`myImage`)
summonZombies(round)
controller.A.onEvent(ControllerButtonEvent.Pressed, function() {
    let projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . 4 5 5 4 . . . . . .
        . . . . . . 2 5 5 2 . . . . . .
        . . . . . . . 2 2 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, player.sprite, 50, 0)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Zombie, function(sprite: Sprite, otherSprite:Sprite) {
    zombie.destroyMe()
    sprites.destroy(sprite)
})