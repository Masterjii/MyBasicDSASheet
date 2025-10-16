// Q19. Find Max in Array
// Input: [1, 9, 2, 5] → Output: 9

// let arr = [1, 9, 2,22,5]
// // console.log(Math.max(...arr));

// function findMax(arr){
//     let result = arr[0];
//     for (let i = 1; i < arr.length; i++){
//         if (arr[i] > result){
//             result = arr[i]
//         }
//     }
//     return result;
// }

// console.log(findMax([1, 9, 45, 2, 5]));

// -------------------------------------------------------

// Q20. Find Min in Array
// Input: [1, 9, 2, 5] → Output: 1

// let arr = [1, 9, 2,22,5]
// console.log(Math.min(...arr));

// function findMin(arr){
//     let result = arr[0];
//     for (let i = 1; i < arr.length; i++){
//         if (arr[i] < result){
//             result = arr[i]
//         }
//     }
//     return result;
// }

// console.log(findMin([10, 9, 45, 2, 5]));

// -------------------------------------------------------

// Q21. Reverse an Array
// Input: [1,2,3,4] → Output: [4,3,2,1]

// function reverse(arr){
//     let result = [];
//     for (let i = arr.length - 1; i >= 0; i--){
//         // if (arr[i] < result){
//             result.push(arr[i])
//         // }
//     }
//     return result;
// }

// console.log(reverse([1,2,3,4]));    // [ 4, 3, 2, 1 ]

// -------------------------------------------------------

// Q22. Check if Arrays are Equal
// Input: [1,2,3], [1,2,3] → Output: true

// const checkEqual = (arr1, arr2) =>{
//    if(JSON.stringify(arr1) === JSON.stringify(arr2)){
//     return true;
//    }else {
//     return false
//    }
// }

// console.log(checkEqual([1,2,3,5,7], [1,2,3,5,7]));

// -------------------------------------------------------
// Q24. Find Missing Number in Range 1-n
// Input: [1,2,3,4,5,7,8], n = 5 → Output: 3

// const findNumber = (arr,n) =>{
//     // let result = "";
//     for (let i = 0; i < n; i++){
//         if (arr[i] !== (i + 1)){
//             return i + 1 ;
//         }
//     }
//     return -1;  // This is a conventional way to indicate that nothing was found. -> -1
// }
// console.log(findNumber([1,2,3,4,6,7], 5));

// -------------------------------------------------------

// Q25. All Pairs with Given Sum
// Input: [1,2,3,4,5], target = 5 → Output: [[1,4],[2,3]]

// const sumPairs = (input, target) =>{
//     let result= [];
//     for (let i = 0; i < input.length; i++){
//         for (let j = i + 1; j < input.length; j++){
//             if (input [i] + input[j] === target){
//                 result.push([input[i],input[j]]);
//             }
//         }
//     }
//     return result;
// }

// console.log(sumPairs([1,2,3,4,5],5))     // [ [ 1, 4 ], [ 2, 3 ] ]

// -------------------------------------------------------

// Q - leetcode - 268. Missing Number

// var missingNumber = function(nums) {   // Fix this problem without gpt & add this on leetcode - 268. Missing Number
//     let arr = nums.toSorted();
//     // console.log("sorted arr:", arr)
//     for (let i = 0; i < arr.length; i++){
//         if(arr[i] !== i ){
//             // console.log("in arr[i]:", arr[i])
//             // console.log("in i:", i)
//             return i;
//         }
//         //   console.log("out arr[i]:", arr[i])
//             // console.log("out i:", i)
//     }
//     return arr.length;
// };

// console.log(missingNumber([3,0,1,2,4,5,6,8,9]));   // 7
// console.log(missingNumber([0,1]));   // 2

// -------------------------------------------------------

// Input: candidates = [2,3,6,7], target = 7
// Output: [[2,2,3],[7]]

// 39. Combination Sum Leetcode   // * need to learn recursion for this

// function findTargetPairs (arr, target) {   // ! wrong solution
//     let result = [];
//     let j = 0;
//     let k = 0;
//     for (let i = 0; i < arr.length; i++){
//         if (arr[i])
//     }
// }

// first go to the arr length then sum the first
// -------------------------------------------------------

// Q26. Move All Zeros to End
// Input: [0,1,0,3,12] → Output: [1,3,12,0,0]

// Approach 1 ->
// function moveZeroEnd (nums) {
//     let arr1 = []; // non zero
//     let arr2 = []; // zero
//     for (let i = 0; i < nums.length; i++){
//         if(nums[i] !== 0){
//             arr1.push(nums[i])
//         }else {
//             arr2.push(nums[i])
//         }
//     }
//     let result = [...arr1,...arr2];
//     return result;
// }

// // console.log(moveZeroEnd([0,1,0,3,12]));   // [ 1, 3, 12, 0, 0 ]
// console.log(moveZeroEnd([0,1,0,3,12]));   // [ 1, 3, 12, 0, 0 ]
// // console.log(moveZeroEnd([0]));   // [ 1, 3, 12, 0, 0 ]

// Approach 2 ->
// function moveZeroEnd (nums) {
//     let arr1 = []; // non zero
//     // let arr2 = []; // zero
//     for (let i = 0; i < nums.length; i++){
//         if(nums[i] !== 0){
//             arr1.push(nums[i])
//         }
//     }

//     for (let i = arr1; i < nums.lenght; i++){
//         nums[i] = 0;
//     }

//     console.log("nums:", nums)

//     // let result = [...arr1,...arr2];
//     // return result;
// }

// // console.log(moveZeroEnd([0,1,0,3,12]));   // [ 1, 3, 12, 0, 0 ]
// console.log(moveZeroEnd([0,1,0,3,12]));   // [ 1, 3, 12, 0, 0 ]
// c

// ---------------------------------------------------------------------------------------------------------------

// Q27. Find Second Largest
// Input: [10, 5, 20, 20] → Output: 10

// const secondLarg = (arr) =>{
//     let largest = 0;           // it works correct with the negative numbers also,
//     let secondL = 0;      // instead of using 0;

//     for (let num of arr){
//         if (num > largest){
//             secondL = largest || -1;
//             largest = num;
//         }else if(num > secondL && num !== largest){
//             secondL = num
//         }
//     }
//     return secondL;
// }
// // console.log(secondLarg([10, 5, 4, 20, 20, 4, 21, 5]));   // 10
// console.log(secondLarg([10, 10, 10]));   // 10

// ---------------------------------------------------------------------------------------------------------------

// 1796. Second Largest Digit in a String Leetcode
// let input = "dfa12321af4d"
// let result = input.split("")    // need to be solve
// let ans = [];
// for (let num of result){
//     num = +num
//     if (typeof num === 'number' && num !== NaN){
//         ans.push(num);
//     }
// }
// let largest = 0;
// let secondL = 0;
// for (let i = 0; i < ans.length; i++){
//     if (ans[i] > largest){
//         secondL = largest;
//         largest = ans[i]
//     }
//     else if (ans[i] > secondL && ans[i] !== largest){
//         secondL = ans[i]
//     }
// }

// const findSecondL = (s) => {
//   let result = s.split(""); // need to be solve
//   let ans = [];
//   for (let num of result) {
//     num = +num;
//     if (!isNaN(num)) {
//       ans.push(num);
//     }
//   }

//   if (ans.length <= 0){    // need to be correct
//     return -1;
//   }

//   console.log("ans:",ans);
//   let largest = 0;
//   let secondL = 0;
//   for (let i = 0; i < ans.length; i++) {
//     if (ans[i] > largest) {
//       secondL = largest || -1;
//       largest = ans[i];
//     } else if (ans[i] >= secondL && ans[i] !== largest) {
//       secondL = ans[i];
//     }
//   }
//   return secondL;
// };

// console.log("largest:", largest);
// console.log("secondL:", secondL);
// console.log(result);
// console.log(findSecondL("dfa12321af4d"));
// console.log(findSecondL("abc1111"));
// console.log(findSecondL("abc011"));

// ---------------------------------------------------------------------------------------------------------------

// Q29. Frequency Count
// Input: [1,1,2,2,2,3] → Output: {1: 2, 2: 3, 3: 1}

const frequencyCount = (input) =>{
  let obj = {};
  let count = 0;
  for (let i = 0; i < input.length; i++){
    if (input[i] === i){
      count++;
    }
  }
  for (let numb in obj){
    console.log("numb", numb);
    console.log("obj[count]", obj[count]);
    obj[numb] = obj[count]
  }
   console.log("obj:", obj);
   console.log("count:", count);
   return obj;
}

console.log(frequencyCount([1,1,2,2,2,3]))

