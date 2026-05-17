/*
This is a simple example of how to use the 'this' keyword in JavaScript.
In JavaScript, 'this' refers to the object that is currently executing the code. It can be used to access properties and methods of that object.

In the example below, we have an object called 'person' with a property 'name' and a method 'greet'. The 'greet' method uses 'this' to access the 'name' property of the 'person' object.


Arrow functions do not have their own this. They inherit this from their surrounding lexical scope, meaning the scope where they are defined, not where they are called. Since object literals do not create a scope, arrow functions inside objects take this from the outer global or module scope instead of the object itself.”
*/
const person = {
    name: 'Alice',
    greet: () => {
        console.log('Hello, my name is ' + this.name);
    }
};
person.greet(); // Output: Hello, my name is Alice