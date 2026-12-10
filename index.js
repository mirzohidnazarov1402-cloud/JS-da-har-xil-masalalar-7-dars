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