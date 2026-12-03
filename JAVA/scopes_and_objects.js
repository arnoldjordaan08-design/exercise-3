// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function LocalScope(){
  let local = "I AM HERE!!!";
  console.log("local:", local);
} 


// TODO: Create a function that tries to modify both variables
function modify() {
  
  globalCount = 6;
  console.log("Updated globalCount:", globalCount);
}

// TODO: Create a Student constructor function
class Student {
  constructor(name, last, age, room) {
    this.name = name;
    this.last = last;
    this.age = age;
    this.room = room;
  }
}

// TODO: Create several student 
let student1 = new Student("Moses", "Jordan", 20,"Room 001")
let student2 = new Student("Luke", "Axehammer", 24,"Room 069")
let student3 = new Student("Mark", "LongBow", 22,"Room 101")

console.log(student1, student2, student3);
// TODO: Create an object literal with nested properties
let me = {
  name:"Kyle",
  last: "Hondkop",
  age:23,
  contact: {
    email: "kyle.hondkop@example.com"
  }
}
console.log(me.contact.email)