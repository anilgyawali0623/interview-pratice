 function User(name){
     this.name= name;
 }


User.prototype.greet= function(){
     console.log("hellow "+ this.name);
}

 console.log("fnalskfa")

const user1= new User("Alice");
user1.greet(); 
const obj = {};

console.log(Object.getPrototypeOf(obj));