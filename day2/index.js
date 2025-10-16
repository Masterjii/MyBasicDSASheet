// * Day2: ->
// ! Q1: Palindrome number -
// Ex - 121,141,1551,22522

// function palindrome (num){
//     const str = num.toString();
//     let start = 0;
//     let end = str.length - 1;     // * Note - .length is only used in string value not number

//     while (start < end){
//         if (str[start] !== str[end])
//             return false
//         start++;
//         end--;
//     }
//     return true;
// }

// console.log(palindrome(10));

// ! Q2: Fibonachi series -
// Ex - 0,1,1,2,3,5,8,13....

// function fibonachi (num){
//     let i = 0;
//     let result = {};
//     while (i < num){
//         result+=num[i]
//     }
//     return result;
// }

// console.log(fibonachi(10));

// ----------------------------------------------------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------------------------------------

// *Day3 ->
// Q1 -> reverse string ->

// let s = ["h","e","l","l","o"];
// console.log("length", s.length)

// function reverseStr(arr){                 // with reverse
//     let result = arr.reverse();
//     return result;
// }
// console.log(reverseStr(s));    // output - [ 'o', 'l', 'l', 'e', 'h' ]

// function reverseStr (arr){
//     let result = [];
//     for (let i = arr.length - 1; i >= 0; i--){              // without reverse
//         // console.log("result");
//         result.push(arr[i])
//         // console.log(result);
//     }
//     return result;
// }

//  console.log(reverseStr(s));

// ----------------------------------------------------------------------------------------------------------------------------------------------

// * Q2 find the first non repeating character -

// const character = "aabbccddfee";

//     let result = "";
//     for (let i = 0; i <= character.length; i++){
// if(character.indexOf(character[i]) === character.lastIndexOf(character[i])){    // *Note - check the condition brackets
//                 result+=character[i]
//                 break;
//             }
//         }

// console.log(findNonRepChar(word))
// console.log("result",result);

// ----------------------------------------------------------------------------------------------------------------------------------------------

// *find max count (Repeate this) -

// / function findMaxCount(nums){
//   let n = nums.length;                   // find lenth of nums
//   let frequencyCount = {};               // initialize empty object for count frequency

//   for (let num of nums){
//     frequencyCount[num]  = (frequencyCount[num] || 0 ) + 1;
//   }

//   for (let num in frequencyCount){
//     if(frequencyCount[num] > Math.floor(n/2)){
//       return parseInt(num);
//     }
//   }
// }

// ----------------------------------------------------------------------------------------------------------------------------------------------

// Q - Remove Duplicates

// const nums = [1,2,3,3,4,5,5,2,6,1,2,8,8];
// // console.log(removeDuplicates(nums))               // [ 1, 2, 3, 4, 5, 6, 8 ]
// let unique;
// let result = []
// for (let i = 0; i < nums.length; i++){
//     if(nums[i] !== unique){
//         unique = true
//         result.push(nums[i])
//     }
//     i++
// }


// console.log("result", result.sort())   // result [ 1, 2, 3, 4, 5, 6, 8 ]

// ----------------------------------------------------------------------------------------------------------------------------------------------

// Q - Print Fibonachi series -

// function fibon(num) {
//   const result = [];
//   let a = 0,
//     b = 1;
//   for (let i = 0; i < num; i++) {
//     result.push(a); // * Note - ensure to add semicolon at the end, if not they send the error
//     [a, b] = [b, a + b];
//   }
//   return result;
// }

// // console.log("result", result)
// console.log(fibon(10));  // o/p - [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];


// ----------------------------------------------------------------------------------------------------------------------------------------------

// Q - Dynamically traverse an nested array  -

// traverse array using recursion 


// ----------------------------------------------------------------------------------------------------------------------------------------------

// Q - Check Anagram 


// function isValid(word1,word2){
//     word1 = word1.split("").sort().join();
//     word2 = word2.split("").sort().join();
//     // console.log("result1", result1);
//     // console.log("result2", result2);

//     return word1 === word1;
    
//     // console.log(result);
// }


// console.log(isValid("anagram", "nagarams"));    // true

// ----------------------------------------------------------------------------------------------------------------------------------------------


// Q - [1,a,2,b,3,c] = [1:a, 2:b, 3:c]

// let arr = [1,"a",2,"b",3,"c"];
// let obj = {}

// for (let i = 0; i < arr.length; i += 2){
//     obj[arr[i]] = arr[i + 1]
// }

// console.log(obj)            // { '1': 'a', '2': 'b', '3': 'c' }

// ----------------------------------------------------------------------------------------------------------------------------------------------


// Q- Two Sum -
// Ex - input = [2,7,11,3,7], target = 9
// output = [0,1]  // By index number

// const input = [2,7,11,3,8,12];
// const input = [3,3];
// const target = 6;

// function twoSum (nums, target){            // Need to be optimized this solution
//       let result =[];           
//     const arrSize = nums.length;
//     for (let i = 0; i < arrSize; i++){
//         for (let j = i + 1; j < arrSize; j++){      
//             if (nums[i] + nums[j] == target){
//                 result.push(i,j);
//             }
//         }
//     }
//     return result;
    
//     }

// console.log(twoSum(input, target));    // [ 0, 1 ]

// ----------------------------------------------------------------------------------------------------------------------------------------------


// Q - COunt Vwels in string

// let word = "Balram";
// let result = word.toLowerCase().split("");
// // console.log(result);

// function countVowels(word){
//     let arr = word.toLowerCase().split("");
//     let count = 0;
//     for (let i = 0; i < arr.length; i++){
//         if(arr[i] === "a" || arr[i] === "e" || arr[i] ===  "i" || arr[i] ===  "o" || arr[i] ===  "u"){
//             count++;
//             // console.log("i:", arr[i], i);
//         }
//     }
//     return count;
// }

// console.log(countVowels("ramKusharam"));

// ----------------------------------------------------------------------------------------------------------------------------------------------

// Count Occurrences of a Character

// let input  = "Banana", count = "a";

// function CountChar(input, target){
//     let word = input.split("");
//     let count = 0;
//     for (let i = 0; i < word.length; i++){
//         if (word[i] === target){
//             count++;
//         }
//     }
//     return count;
// }

// console.log(CountChar(input,count));

// ----------------------------------------------------------------------------------------------------------------------------------------------

// Q - Capitalize First Letter of Each Word

// let word = "you are good"  // "You Are Good"

// let result  = word.split(" ").map(value => value[0].toUpperCase() + value.slice(1)).join(" ");
// console.log("result", result);     // You Are Good

// ----------------------------------------------------------------------------------------------------------------------------------------------

// Check if a String Contains Only Digits
// Input: "12345" → Output: true

// let input = "12345";
// let result  = +input
// console.log(typeof result)

// if (typeof result === 'number'){
//     console.log(true)
// }

// ----------------------------------------------------------------------------------------------------------------------------------------------


// Find the Longest Word in a Sentence
// Input: "I love programming" → Output: "programming"

// let input = "I love programming";

// let result = input.split(" ").filter(findMax)
// function findMax(input){
//    if (input.length > 5) {

//     //    console.log("input", input)
//        return input.length > 5;
//    }
// }

// console.log(input)

// ---------------------------------------------------------------------------------------------------------

// Q1. Palindrome Number
// Check if a number is a palindrome (same forward and backward).
// Input: 121 → Output: true
// Input: 10 → Output: false

// * Approach 1->
// const checkPalindrom = (input) => {
//     console.log("input", input);
//     let pal2 = input.split("").reverse().join("");
//     console.log("pal2", pal2);
//     if(input === pal2){
//         return true;
//     }
//     return false;
// }

// * Approach 2 ->
// const checkPalindrom = (input) => {
//     let str = input.toString();
//     let reversed = '';
//     for (let i = str.length - 1; i >= 0; i--){
//         reversed+=str[i];
//     }
//     if (reversed === str){
//         return true;
//     }
//     return false;
// }

// console.log(checkPalindrom(121))

// -----------------------------------------+----------------------------------------------------------------


// Q2. Fibonacci Series
// Print the Fibonacci sequence up to N terms.
// Input: 10 → Output: [0,1,1,2,3,5,8,13,21,34]

// const fibo = (input)=>{
//     let result = [];
//     for (let i = 0; i < result.length; i++){
        
//     }
// }






