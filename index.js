// 2-masala  ----------------->

// function stars(num) {
// let result = ""

//     for (let i = 0; i < num; i++) {
//        for (let j = 0; j < num; j++) {
//         if(i === 0 || i === num - 1 || j === 0 || j === num - 1) {
//             result += "* "
//         } else if(i + j >= num - 1 ) {
//             result += "* "
//         } else {
//             result += "  "
//         }
//        }
//        result += "\n"
//     }
//     return result
// }

// console.log(stars(20));



// 3-masala ---------------->

// function stars(num) {
// let result = ""

//     for (let i = 0; i < num; i++) {
//        for (let j = 0; j < num; j++) {
//         if(i === 0 || i === num - 1 || j === 0 || j === num - 1) {
//             result += "* "
//         } else if(i + j <= num - 1 ) {
//             result += "* "
//         } else {
//             result += "  "
//         }
//        }
//        result += "\n"
//     }
//     return result
// }

// console.log(stars(20));



// 4-masala ------------>

// let obj = {
//   name: "Usmon",
//   age: 22,
//   surname: "Aliyev",
//   birthYear: "2000",
//   money: 4000,
//   a: 77
// }

// function sumNumbers(oby) {
//   let sum = 0;

//   for (let key in oby) {
//     if (typeof oby[key] === "number") {
//       sum += oby[key];
//     }
//   }

//   return sum;
// }

// console.log(sumNumbers(obj));



// 5-masala

// function clone(arr) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     result.push([...arr]);
//   }

//   return result;
// }

// console.log(clone([1, 1]))
// console.log(clone([1, 2, 3]))
// console.log(clone(["x", "y", "z", "c"]))

// 7-masala ------------>

// function nSon(n) {
// let result = ""

// if (n % 4 === 0) {
//    result = true 
// } else {
//     result = false
// }
// return result
// }

// console.log(nSon(16));
// console.log(nSon(13));
// console.log(nSon(2));



// 8-masala

// function  reverseWord(arr) {
// let result = ""
// let abs = []

// for (let i = arr.length - 1; i >= 0; i--) {
//     result += arr[i]
//     abs.push(arr[i])
// }
// return abs
// }
// console.log(reverseWord(["h", "e", "l", "l", "o"]));



// 9-masala ------------->

// function lets(s) {
//   let result = "";

//   for (let i = 0; i < s.length; i++) {
//     const abs = s[i];

//     if (abs === "I") {
//       result += "A";
//     } else if (abs === "A") {
//       result += "I";
//     } else {
//       result += abs;
//     }
//   }

//   return result;
// }

// console.log(lets("IceCreAm")); 


// 10-masala -------------->

// function stars(num) {
// let result = ""

//     for (let i = 0; i < num; i++) {
//        for (let j = 0; j < num; j++) {
//         if(i === 0 || i === num - 1 || j === 0 || j === num - 1) {
//             result += "* "
//         } else if(i + j === num - 1 && j >= num / 2 || i < num / 2 && i === j ) {
//             result += "* "
//         } else {
//             result += "  "
//         }
//        }
//        result += "\n"
//     }
//     return result
// }

// console.log(stars(20));