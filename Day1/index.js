// Day1

// Array methods ✅ - push,pop,lenght,join,toString,shift,unshift,delete,concat,splice,slic,forEach,map,filter,find,findIndex,sort,reduce,reduceRight

// const arr = [1,2,3,4];
// const arr2 = ["ram", "balram", "jay"];

// let result = arr.push(5);
// console.log(arr);
// console.log(result);
// arr2.pop();
// console.log("arr2", arr2.length);
// let result2 = arr.concat(arr2);
// console.log("result2", result2);

// -------------------------------------------------------------------------------------------------------------------

// Recursion -

// function ram(){
//     return balram();
// }
// function balram(){
//     return muskan();
// }

// function muskan(){
//     return true;
// }

// console.log(ram());

function recurshiveFn(){
    let count = 0;
    count++;
    console.log(count);
    recurshiveFn()
}

recurshiveFn();