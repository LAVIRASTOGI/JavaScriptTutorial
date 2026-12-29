let age = 40;
if (age >= 18) {
  console.log("yes i am a adult");
} else {
  console.log("no i am not adult");
}

let marks = 50;

if (marks >= 90) {
  console.log("grade is A");
} else if (marks >= 60 && marks < 90) {
  console.log("grade is B");
} else if (marks >= 40 && marks < 60) {
  console.log("grade is C");
} else {
  console.log("grade is D");
}

console.log("Hi");

// switch

let day = "Thursday";

switch (day) {
  case "Monday":
    console.log("its JS class");
    break;
  case "Tuesday":
    console.log("its JS class on tues");
    break;
  case "Thursday":
    console.log("its JS class on thurs");
    break;
  default:
    console.log("wrong input");
    break;
}

let v1 = age > 18 ? "adult" : "Minor";
console.log(v1);
