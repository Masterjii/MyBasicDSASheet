
// Q1:
// const checkPalindrom = (num) =>{
//     let num2 =num.toString().split("").reverse().join("");
//     console.log("num2", num2);
//     if(num2 == num){
//         return true;
//     }
//     return false;
// }

// // console.log(checkPalindrom("121"));
// console.log(checkPalindrom(121));

// --------------------------------------------------------------------------------------

// Q2:
// ✅
// const printFibo = (num) => {
//     let a = 0;
//     console.log(a);
//     let b = 1;
//     if (num>1){console.log(b);}
//     for(let i = 3; i <= num; i++){
//         const c = a + b;
//         console.log(c);
//         a = b;
//         b = c;
//     }
// }

// printFibo(10)

// console.log(printFibo(10));

// --------------------------------------------------------------------------------------

// const reverseStr = (arr) =>{
//     let arr2 = arr.reverse();
//     return arr2;
// }

// const reverseStr = (arr) =>{
//     let arr2 = []
//     for (let i = arr.length - 1; i >= 0 ; i--){
//         arr2.push(arr[i])
//     }
//     return arr2;
// }

// console.log(reverseStr(["h","e","l","l","o"]));

// --------------------------------------------------------------------------------------

// const firstNonRepeating  = (input) =>{
// let result = "";
// for (let i = 0; i < input.length; i++){
//     if(input.indexOf(input[i]) === input.lastIndexOf(input[i])){
//         result+=input[i]
//     }
// }
// return result;
// }

// console.log(firstNonRepeating("aabbccddeege"));  // g

// --------------------------------------------------------------------------------------

// const findMaxCount = (numb) =>{
//     let n = numb.length;
//     let frequencyCount = {}
//     for(let num of numb){
//         frequencyCount[num] = (frequencyCount[num] || 0) + 1;
//     }
//     for (let num in frequencyCount){
//         if(frequencyCount[num] >= Math.floor(n/2)){
//             return parseInt(num)
//         }
//     }
// }

// console.log(findMaxCount([1,2,3,2,2,2,4,1,1,1,1,1]));

// --------------------------------------------------------------------------------------

// const checkAnagram = (input) => {
//     let str = input.split("").sort().join("");
//     console.log("str", str);
//     let str2 = str.split("").sort().join("");
//     console.log("str2", str2);

//     if (str = str2){
//         return true;
//     }
//     return false;
// }

// console.log(checkAnagram("anagram"));

// --------------------------------------------------------------------------------------

// const checkPalindrome = (input) =>{
    // const p1 = input.split("").reverse().join("");
    // if (p1 === input){
    //     return true;
    // }
    // return false;

    // -----------------------------------------

//     let str = input.toString();
//     let start = 0;
//     let end = str.length - 1;
//     while (start < end){
//         if (str[start] !== str[end]){
//             return false;
//         }
//         start++;
//         end--;
//     }
//     return true;
// }

// console.log(checkPalindrome("1221"));

// ------------------------------------------------------------------------

// const series = (input) => {
//     let result = [];
//     let a = 0;
//     let b = 1;
//     for (let i = 0; i<input; i++){
//         result.push(a);
//         [a, b] = [b, a+b];
//     }
//     return result;
// }

// console.log(series(10));

// ----------------------------------------------------------------------------

// const final = (input) =>{
//     let word = input.reverse();
//     return word;
// }

// console.log(final(["r","a","m"]));

// -----------------------------------------------------

// const character = (input) =>{
//     let result = "";
//     for (let i = 0; i < input.length; i++){
//         if (input.indexOf(input[i]) === input.lastIndexOf(input[i])){
//             result += input[i];
//             break;
//         }
//     }
//     return result;
// }

// console.log(character("ffkkrrnccc"));

// -------------------------------------------------------------------------------------------------

// const arrObj = (arr) =>{
//     let result = {};
//     for (let i = 0; i < arr.length; i+=2){
//         result[arr[i]] = arr[i + 1]
//     }
//     return result;
// }

// console.log(arrObj([1, "a", 2, "b", 3, "c"]));

// -----------------------------------------------------------------------------------------------------

// const twoSum = (input, target) => {
//     // let result = [];
//     for (let i = 0; i < input.length; i++){
//         for (let j = 1; j < input.length; j++){
//             if ((input[i] + input[j]) === target){

//                 return [i,j]
//             }
//         }
//     }
//     return null;
// }

// console.log(twoSum([2,7,11,3,8],19));

// ----------------------------------------------------------------------------------------------------------


// const countWords  = (str) => {
//     let input = str.toUpperCase();
//     let count = 0;
//     for (let i = 0; i < input.length; i++){
//         if (input[i] === 'A' || input[i] === 'E' || input[i] === 'I' || input[i] === 'O' || input[i] === 'U' ){
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countWords("ramKusharam"));











