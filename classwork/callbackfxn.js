// heigher order functions
// (1) forEach function 
// let arr= [1,2,3,4];
// arr.forEach(function(val){
//     console.log(val);
// });

//  let cityname=["delhi","mumbai","chaina"]
// cityname.forEach((val) =>
// {
//       console.log(val.toUpperCase());

// });
// // map fuction 
// let arr1= [4,5,6,7]
// arr1.map((val1) => {
//     console.log(val1);
// });

// //filter function 
// let numbers = [1, 2, 3, 4, 5, 6];

// let evenNumbers = numbers.filter(function(num) {
//     return num % 2 === 0;
// });

// console.log(evenNumbers);


// //reduce function 
// let arrr=[1,2,4,5,6]
// arrr.forEach(function(val){

//     console.log(val*val);
// });

let mark = [1, 2, 3, 4];

let result = mark.reduce((res, cur) => {
    return res + cur;
});
console.log(result);

const marks = [67, 86, 64, 24];

const topper = marks.reduce((max, current) => {
    return current > max ? current : max;
});

console.log(topper);