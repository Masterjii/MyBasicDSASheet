// Q1. Palindrome Number
// Check if a number is a palindrome (same forward and backward).
// Input: 121 → Output: true
// Input: 10 → Output: false

// Approach 1 ->
// function checkPalindrom (input){
//     let result = input.split("").reverse().join("");
//     if (input === result){
//         return true;
//     }
//     return false;
// }

// console.log(checkPalindrom("121"));



// ------------------------------------

// Approach 2 ->  // * need to be revise
// function checkPalindrom (input){
//    let str = input.toString();
//    let start = 0;
//    let end = str.length - 1;
//    while (start < end){
//     if (str[start] !== str[end]){
//         return false
//     }
//     start++;
//     end--;
//    }
//    return true;
// }

// // reverse
// console.log(checkPalindrom(123321));  // true

// ------------------------------------
// ------------------------------------


// Q2. Fibonacci Series
// Print the Fibonacci sequence up to N terms.
// Input: 10 → Output: [0,1,1,2,3,5,8,13,21,34]

// function printFibo (input){   // * Need to be revise
//     let result = [];
//     let a = 0;
//     let b = 1;
//     for (let i = 0; i < input; i++){
//         result.push(a);
//         [a, b] = [b, a + b];
//     }
//     return result;
// }

// console.log(printFibo(10))

// ------------------------------------
// ------------------------------------


// Q3. Reverse a String (Array of Characters)
// Reverse an array of characters.
// Input: ["h","e","l","l","o"] → Output: ["o","l","l","e","h"]

// function revArr (input){             // * need to be revise
//     let result = [...input]           // * use spread operator for storing string value in array "hello" -> [ 'h', 'e', 'l', 'l', 'o' ]
//     let ans = [];
//     for (let i = result.length - 1; i >= 0; i--){
//         ans.push(result[i]);
//     }
//     let ans2 = ans.join("");
//     return ans2;

// }

// console.log(revArr("hello"))

// ------------------------------------
// ------------------------------------

// Q4. First Non-Repeating Character
// Find the first character that doesn’t repeat.
// Input: "aabbccddfee" → Output: "f"

// let character = "aabbccdkdee";

// let result= "";
//     for (let i = 0; i < character.length; i++){      // * implement without index
//         if(character.indexOf(character[i]) === character.lastIndexOf(character[i])){
//             result+=character[i];
//             break;
//         }
//     }
//     console.log("result:", result)

// ------------------------------------
// ------------------------------------


// Q5. Find Element with Max Count (> n/2 times)
// Find the element that appears more than half the time.
// Input: [1,2,3,2,2,2] → Output: 2

// function findMaxCount (nums){
//     let n = nums.length;
//     let frequencyCount = {};

//     for (let num of nums){
//         frequencyCount[num] = (frequencyCount[num] || 0) + 1;
//     }

//     for (let num in frequencyCount){
//         if (frequencyCount[num] > Math.floor(n/2)){
//             return parseInt(num)
//         }
//     }
// }

// console.log(findMaxCount([1,2,1,1,1,1,2,2,2]))

// ------------------------------------
// ------------------------------------

// Q6. Remove Duplicates from Array
// Return unique elements from array.
// Input: [1,2,3,3,4,5,5,2,6,1,2,8,8]
// Output: [1,2,3,4,5,6,8]

// function findUnique (nums){
//     let unique = false;
//     let result = [];

//     for (let i = 0; i < nums.length; i++){
//         if (unique[i] !== true){
//             unique[i] = true;
//             result.push(nums[i])
//         }
//         i++;
//     }
//     return result.sort();
// }

// console.log(findUnique([1,2,3,3,4,5,5,2,6,1,2,8,8]));

// ------------------------------------
// ------------------------------------

// Q8. Dynamically Traverse Nested Array
// (Not implemented, just mentioned.)

// let arr = [[ // Level 2 Array
//     { // Object 1
//       id: "A001",
//       category: "Produce",
//       items: [ // Level 3 Array (nested within an object)
//         {
//           type: "fruit",
//           name: "Apple",
//           varieties: [ // Level 4 Array
//             {
//               varietyName: "Granny Smith",
//               color: "Green",
//               origin: "Australia",
//               attributes: { // Nested Object
//                 tartness: 8, // out of 10
//                 isCrisp: true
//               }
//             },
//             {
//               varietyName: "Fuji",
//               color: "Red-Pink",
//               origin: "Japan",
//               attributes: {
//                 sweetness: 7,
//                 isJuicy: true
//               }
//             }
//           ]
//         },
//         {
//           type: "vegetable",
//           name: "Broccoli",
//           parts: [ // Level 4 Array
//             { partName: "Floret", edible: true },
//             { partName: "Stalk", edible: true, preparation: "Peel first" }
//           ]
//         }
//       ]
//     }
//   ],
//   [ // Level 2 Array
//     { // Object 2
//       id: "B002",
//       category: "Electronics",
//       departments: [ // Level 3 Array
//         {
//           departmentName: "Computing",
//           products: [ // Level 4 Array
//             {
//               productType: "Laptop",
//               brand: "TechEvo",
//               model: "XG-Pro 15",
//               specs: { // Nested Object
//                 cpu: "Intel i9",
//                 ram: "32GB",
//                 storage: [ // Level 5 Array (nested within an object)
//                   { type: "SSD", size: "1TB" },
//                   { type: "HDD", size: "2TB", optional: true }
//                 ],
//                 display: { // Deeper Nested Object
//                   size: "15.6 inch",
//                   resolution: "4K",
//                   panelType: "OLED"
//                 }
//               },
//               accessories: [ // Level 5 Array
//                 "Charger",
//                 "Protective Sleeve"
//               ]
//             },
//             {
//               productType: "Keyboard",
//               brand: "ClickMaster",
//               type: "Mechanical",
//               switchType: "Blue"
//             }
//           ]
//         },
//         {
//           departmentName: "Audio",
//           products: [ // Level 4 Array
//             {
//               productType: "Headphones",
//               brand: "SoundWave",
//               model: "Quietude ANC",
//               features: { // Nested Object
//                 noiseCancelling: true,
//                 connection: ["Bluetooth 5.2", "3.5mm Jack"],
//                 batteryLife: "30 hours"
//               }
//             }
//           ]
//         }
//       ]
//     },]
// ]

// ------------------------------------
// ------------------------------------

// Q9. Check Anagram
// Check if two words are anagrams.
// Input: "anagram", "nagaram" → Output: true

// function checkAna (input1, input2){
//     let ana1 = input1.split("").sort().join("");
//     let ana2 = input2.split("").sort().join("");
//     if(ana1 === ana2){
//         return true;
//     }
//     return false;
// }

// console.log(checkAna("anagrapm", "napgaram"))

// ------------------------------------
// ------------------------------------

// Q10. Convert Array to Object
// Input: [1, "a", 2, "b", 3, "c"]
// Output: { '1': 'a', '2': 'b', '3': 'c' }

// function convertObj (input){
//     let result = {};
//     for (let i = 0; i < input.length; i+=2){
//         result[input[i]] = input[i + 1]
//     }
//     return result;
// }

// console.log(convertObj([1, "a", 2, "b", 3, "c"]));

// ------------------------------------
// ------------------------------------

// Q11. Two Sum
// Return indices of two numbers that add up to the target.
// Input: [2,7,11,3,8], target = 18 → Output: [0,1]

// const twoSum = (input, target) => {
//     // let result = [];
//     for ( let i = 0; i < input.length; i++){
//         for (let j = 1; j < input.length; j++){
//             if ((input[i] + input[j]) === target){
//                 return [i,j];
//             }
//         }
//     }
// }

// console.log(twoSum([2,7,11,3,8],19));    // [ 2, 4 ]

// ------------------------------------
// ------------------------------------


// Q12. Count Vowels in a String
// Input: "ramKusharam" → Output: 4

// const countVowel = (input) =>{
//     let arr = input.toUpperCase();
//     let count = 0;
//     for(let i = 0; i < input.length; i++){
//         if(arr[i] === "A" || arr[i] === "E" || arr[i] === "I" || arr[i] === "O" || arr[i] === "U"){
//             count++;
//         }
//     } 
//     return count;
// }

// console.log(countVowel("ramKushaeaUram ae"));    // 9

// ------------------------------------
// ------------------------------------

// Q13. Count Occurrences of a Character
// Input: "Banana", char = "a" → Output: 3

// const countChar = (input, target) => {
//     let count = 0;
//     for (let i = 0; i < input.length; i++){
//         if (input[i] === target){
//             count++;
//         }
//     }
//     return count;
// } 

// console.log(countChar("Bananbab", "a"));

// --------------------------------------------
// --------------------------------------------

// Q14. Capitalize First Letter of Each Word
// Input: "you are good" → Output: "You Are Good"

// const capFirst = (input) => {
//     let word1 = input.split(" ").map((n)=> n[0].toUpperCase() + n.slice(1)).join(" ");
//     return word1;
// }

// console.log(capFirst("you are good"));

// --------------------------------------------
// --------------------------------------------

// Q15. Check if String Contains Only Digits
// Input: "12345" → Output: true

// const checkNum = (input) => {
//     let word = +input;
//     if (typeof word === 'number'){
//         return true;
//     }
//     return false;
// }

// console.log(checkNum("12345"));

// --------------------------------------------
// --------------------------------------------

// Q16. Find Longest Word in a Sentence
// Input: "I love programming" → Output: "programming"

// const findLong = (input) => {
//     let word1 = input.split(" ");
//     let longest = "";
//     for (let i = 0; i < word1.length; i++){
//         if(word1[i].length > longest.length){
//             longest = word1[i]
//         }
//     }
//     return longest;
// }

// console.log(findLong("I love programming"));

// --------------------------------------------
// --------------------------------------------


// Q17. Sort this array
// Input: [1,2,3,3,4,5,5,2,6,1,2,8,8] -> [1,2,3,4,5,6,8]



// Q18. Sort this string / array alphabetically
// Input: "abdcegf" -> "abcdefg"  //string
// Input: ["a", "d", "b", "c"] -> ["a", "b", "c", "d"]  //array

// Q - Claculate the factorial N

// const calculateFact = (n) =>{
//     let result = "";
//     for (let i = 0; i <= n; i++){
//         // for (let j = 0; j <= n; j++){
//         //     result = i * j
//         // }
        
//     }
//     return result;
// } 

// console.log(calculateFact(5));

// ---------------------------------------------

// Q25. All Pairs with Given Sum
// Input: [1,2,3,4,5], target = 5 → Output: [[1,4],[2,3]]

// const sumPairs = (input, target) => {
//     let result = [];
//     for (let i = 0; i < input.length; i++){
//         for (let j = i + 1; j < input.length; j++){
//             if (input[i] + input[j] === target){
//                 result.push([input[i],input[j]])
//                 // result.push(i,j)
//             }
//         }
//     }
//     return result;
// }

// console.log(sumPairs([1,2,3,4,5],5))

// ---------------------------------------------

// Q24. Find Missing Number in Range 1-n
// Input: [1,2,4,5], n = 5 → Output: 3

// const findMissingNum = (input, target) => {
//     for (let i = 0; i < input.length; i++){
//         if (input[i] !== (i + 1)){
//             return i + 1;
//         }
//     }
//     return -1;
// }

// console.log(findMissingNum([1,2,4,5],5));

// ---------------------------------------------

// Q20. Find Min in Array
// Input: [1, 9, 2, 5] → Output: 1

// const findMin  = (input) => {
//     let min = input[0];
//     for (let i = 0; i < input.length; i++){
//         if (input[i] < min){
//             min = input[i]
//         }
//     }
//     return min;
// }

// console.log(findMin([6, 1, 9, 2, 5, 0]))

// ---------------------------------------------

// Q15. Sort this array & Remove Duplicates
// Input: [1,2,3,3,4,5,5,2,6,1,2,8,8] -> [1,2,3,4,5,6,8]

// const removeDuplicates = (input) =>{
//     let result = [];
//     let isUnique = false;
//     for (let i = 0; i < input.length; i++){
//         if (input[i] !== isUnique){
//             isUnique = true;
//             result.push(input[i])
//         }
//         i++
//     }
//     return result.sort();
// }

// console.log(removeDuplicates([1,2,3,3,4,5,5,2,6,1,2,8,8]));





