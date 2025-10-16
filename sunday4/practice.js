


// Q23. Remove Duplicates
// Input: [1,2,2,3,4,4,5] → Output: [1,2,3,4,5]

// const removeDuplicates = (arr) =>{         // this is the optimum solution
//     let seen = {};
//     let result = [];
//     for (let i = 0; i < arr.length; i++){
//         if(!seen[arr[i]]){
//             seen[arr[i]] = true;
//             result.push(arr[i])
//         }
//     }
//     return result.sort();
// }

// console.log(removeDuplicates([1,2,2,3,4,4,5]));    // output - [ 1, 2, 4, 5 ]

// -----------------------------------------------------------------------------------

// nput: "abdcegf" -> "abcdefg"  //string
// Input: ["a", "d", "b", "c"] -> ["a", "b", "c", "d"]  //array

// const sortAlpha = (input) =>{
//     let result = input.split("").sort().join("");
//     return result;
// }

// console.log(sortAlpha("abdcegf"));

// -----------------------------------------------------------------------------------

// Q14. Find Longest Word in a Sentence
// Input: "I love programming" → Output: "programming"

// const findLongest = (sentence) =>{
//     let longest = "";
//     let word = sentence.split(" ");
//     for(let i = 0; i < word.length; i++){
//         if(word[i].length > longest.length){
//             longest = word[i]
//         }
//     }
//     return longest;
// }

// console.log(findLongest("I love programming & coding"));    // programming

// -----------------------------------------------------------------------------------


// Q13. Check if String Contains Only Digits
// Input: "12345" → Output: true


// const checkinput = (input) =>{
//     let typeCheck = +input;
//     if (typeof typeCheck === 'number'){
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(checkinput("123456"));

// -----------------------------------------------------------------------------------

// Q12. Capitalize First Letter of Each Word
// Input: "you are good" → Output: "You Are Good"

// const capFirst = (input) =>{
//     // let result = input.split(" ").map((n)=> n[0].toUpperCase().slice(1)).join(" ");
//     // let result = input.split(" ");
//     let result = input.split(" ").map((n)=> n[0].toUpperCase() + n.slice(1)).join(" ");
//     console.log("result:", result);
//     return result;
// }

// console.log(capFirst("you are good"));



