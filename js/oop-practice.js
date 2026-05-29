// // STEP 1
//     class Cat {
//         constructor(name) {
//             this.name = name
//         }
//     }

//     class Dog {
//         constructor(name) {
//             this.name = name
//         }
//     }

// // STEP 2

// const myCat = new Cat("kat")
// const myDob = new Dog("Dogg")

// console.log(myCat)
// console.log(myDog)



// // STEP 3

// class Animal {
//     constructor() {
        
//     }

//     created() {
//         console.log("The animal has been created.")

//     }

// }


// // STEP 4

    // class Animal {
    //     constructor(message) {
    //         this.message = message

    //     }
    //     created () {
    //         console.log(this.message)

    //     }
    // }

    // const a1 = new Animal("The animal has been created with a custom message")
    // a1.created()


// STEP 5

// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type = type;
//         this.breed = breed;
//         this.color = color;
//         this.height = height;
//         this.length = length;
//     }

//     speak() {
//         if (this.type === "dog") {
//             return `The ${this.color} dog is barking!`;
//         } else if (this.type === "cat") {
//             return `The ${this.color} cat is meowing!`;
//         }
//     }
// }

// const pet2 = new Animal("cat", "Siamese", "white", "1ft", "1.5ft");
// console.log(pet2.speak());

// // STEP 6


// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type = type;
//         this.breed = breed;
//         this.color = color;
//         this.height = height;
//         this.length = length;
//     }
// }

// const myAnimal = new Animal("dog", "Labrador", "black", "2ft", "3ft");

// // Display properties using for-in loop
// for (let prop in myAnimal) {
//     console.log(`${prop}: ${myAnimal[prop]}`);
// }

// STEP 7

// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type = type;
//         this.breed = breed;
//         this.color = color;
//         this.height = height;
//         this.length = length;
//     }

//     speak() {
//         if (this.type === "dog") {
//             return `The ${this.color} dog is barking!`;
//         } else if (this.type === "cat") {
//             return `The ${this.color} cat is meowing!`;
//         }
//     }
// }

// const pet = new Animal("cat", "Siamese", "white", "1ft", "1.5ft");
// console.log(pet.speak());



// // STEP 8
// class Animal {
//     #type;
//     #breed;
//     #color;
//     #height;
//     #length;

//     constructor(type, breed, color, height, length) {
//         this.#type = type;
//         this.#breed = breed;
//         this.#color = color;
//         this.#height = height;
//         this.#length = length;
//     }

//     // private method
//     #checkType() {
//         return this.#type === "dog" ? "dog" : "cat";
//     }

//     // privileged method
//     speak() {
//         const animalType = this.#checkType();
//         return `The ${animalType} has made a noise!`;
//     }
// }

// const pet2 = new Animal("dog", "Husky", "gray", "2ft", "3ft");
// console.log(pet2.speak());

// // STEP 9
// String.prototype.findWords = function(word) {
//     const regex = new RegExp(word, "gi");
//     const matches = this.match(regex);
//     const count = matches ? matches.length : 0;

//     alert(`The word "${word}" was found ${count} times.`);
// };

// const paragraph = "The dog chased another dog because the dog was excited.";
// paragraph.findWords("dog");
