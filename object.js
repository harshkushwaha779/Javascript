// object is kind of like map/dictonary where we have "key-value" pairs

var person={
    name:"harsh",
    age:20,
    percentage:67.98,
    isMarried:"no",
}
person.weight=5; //ADD
person.age=10; //UPDATE
delete person.age //DELETE
console.log(person.isMarried);
console.log(person["percentage"]);
console.log(person["weight"]);
console.log(person);

// let student = {
//     rollNo: 101,
//     name: "Harsh Kushwaha",
//     age: 19,
//     course: "B.Tech",
//     branch: "Electronics",
//     college: "AKTU"
// }

// console.log("Roll No:", student.rollNo);
// console.log("Name:", student.name);
// console.log("Age:", student.age);
// console.log("Course:", student.course);
// console.log("Branch:", student.branch);
// console.log("College:", student.college);

// let student = {
//     rollNo: 491,
//     name: "Harsh Kushwaha",
//     age: 20,
//     course: "B.Tech",
//     branch: "cse"
// };

// for (let key in student) {
//     console.log(key + " : " + student[key]);
// }