//function declaration 
// function greeting(){
//     console.log("hello coder army,strike is coming soon");
//     return 54;  //undefined htane ke liye return jruri hai
// }
// function addnumber(num1,num2,num3=0,num4=0){
//     const sum=num1+num2+num3+num4;
//     console.log(sum);
//     return sum;
   
// }
// //  greeting();
// //  addnumber(43,89);
// //  console.log(greeting());
// //  console.log(addnumber(45,35));
// addnumber(6,7);

//Rest operator
function addnumber(...num){
    console.log(num);

}
addnumber(6,7);
addnumber(6,7,8);
addnumber(6,7,8,9);