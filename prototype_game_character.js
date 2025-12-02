// prototype_game_character.js

// -------------------------------------
// GAME CHARACTER CLASS (Prototype)
// -------------------------------------
class GameCharacter {
  constructor(name, level, weapon) {
    this.name = name;
    this.level = level;
    this.weapon = weapon;
  }

  // Clone method (Prototype Pattern)
  clone() {
    return new GameCharacter(this.name, this.level, this.weapon);
  }
}

// -------------------------------------
// MAIN FUNCTION (DEMO)
// -------------------------------------
function main() {
  // Original character
  const warrior = new GameCharacter("Warrior", 10, "Sword");

  // Clone character
  const warriorClone = warrior.clone();
  warriorClone.name = "Warrior Clone"; // modifying clone

  // Print both objects
  console.log("Original Character:", warrior);
  console.log("Cloned Character:", warriorClone);
}

main();
