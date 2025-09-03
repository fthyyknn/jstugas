// // class Animal{
// //     constructor() {
// //         if (new.target === Animal) {
// //             throw new Error("Animasi adalah abstract class, tidak bisa di instalasi!");
// //         }
// //     }

// //     makeSound() {
// //         throw new Error("Harus diimplementasikan di subclass!");
// //     }
// // }

// // class Wolf extends Animal {
// //     makeSound() {
// //         return "Woof!";
// //     }
// // }

// // class Yogish extends Animal {
// //     makeSound() {
// //         return "Meow!";
// //     }
// // }

// // let d = new Wolf();
// // console.log(d.makeSound());

// // let a = new Animal(); //error
// class engine {
//     start () {
//         console.log("Mesin nyala");
//     }
// }

// class Car {
//     constructor() {
//         this.engine = new engine();
//     }
//     drive() {
//         this.engine.start();
//         console.log("Mobil jalan");
//     }
// }

// let car = new Car();
// car.drive();