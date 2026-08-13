// Non primitive data types->mutable-changes kr skte hai
//Array

//  let marks=[67,89,43,25];
// console.log(marks);
// console.log(marks.length);
// console.log(typeof(marks));
// marks[3]=67;
// console.log(marks);
// console.log(marks[2]);

// //printing values of array
// for(let i of marks){
//     console.log(i);
// }
// let a=[{Name:"Prateek", CGPA:7.8 , city:"Delhi"},
//        {Name:"Rahul", CGPA:9.5 , city:"Mumbai"},
//        {Name:"ishan", CGPA:7.5, city:"srinagar"}];

// //console.table(a);

// for(let i=0;i<a.length;i++){
//     if(a[i].CGPA>9){
//         console.log(a[i].Name)
//     }
// }

let prices = [100, 200, 300, 400];

  console.log("Original Prices:", prices);

  let discount = true;
  if (discount) {
    for (let i = 0; i < prices.length; i++) {
      prices[i] = prices[i] - (prices[i] * 10 / 100);
    }
    console.log("Prices after 10% discount:", prices);
  } else {
    console.log("Discount not available yet");
  }

//different data types also valid

// let name=['harsh',76,'98',true]; //true->boolean
// console.log(typeof(name)); //->object type
// console.log(name[2]);
// name[3]='false';
// console.log(name);

//push pop also valid
//push
// name.push(87);
// name.push('hgfya');
// name.unshift(6); // add at start
// console.log(name);
//pop
 //name.pop();
//  name.shift();// delete at first  
//  console.log(name);

//starting me add krta hu
//NOR PREFERRED

// name.unshift(12); 
// console.log(name);
//delet kr skta hu
// name.shift();
// console.log(name);

// for(let i=0;i<name.length;i++){
// console.log(name[i]);
// }
//for adding two or more arrays
// const arr1=[19,54,'harsh',45,34];
//  const arr2=[65,78,445,21,89];
// arr1.push(arr2);
// console.log(arr1);
// const arr3=arr2.concat(arr1); //arr2+arr3
// console.log(arr3)  //both are same
// console.log(arr2.concat(arr1));

//spread operator->individual items ko bahar nikalega
// const arr4=[78,54,23,78,'kush'];
// console.log(...arr1,...arr1,...arr4);

// const names=['Harsh','ritik','nandini','deepika','hemant'];
// console.log(names.sort()); //sorting on basis of ascii val ues
// console.log(names.reverse()); //phle sort hua ascending order me fir reverse to descending


