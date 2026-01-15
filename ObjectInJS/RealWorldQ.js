// Practical Real-World Questions:

// Given an array of objects with user data, how would you find users older than 30?
const users = [
    {
      id: 1,
      name: "Alice Johnson",
      age: 28,
      email: "alice.johnson@example.com",
      city: "New York",
      active: true
    },
    {
      id: 2,
      name: "Bob Smith",
      age: 34,
      email: "bob.smith@example.com",
      city: "Los Angeles",
      active: false
    },
    {
      id: 3,
      name: "Charlie Davis",
      age: 25,
      email: "charlie.davis@example.com",
      city: "Chicago",
      active: true
    },
    {
      id: 4,
      name: "Dana Lee",
      age: 30,
      email: "dana.lee@example.com",
      city: "San Francisco",
      active: true
    },
    {
      id: 5,
      name: "Eve Martinez",
      age: 40,
      email: "eve.martinez@example.com",
      city: "Miami",
      active: false
    }
  ];
  
  const data=users.filter((Element)=>Element.age>30);
console.log(data);


// Find users who are both older than 30 and active.

  const over30Active=users.filter((Element)=>Element.age>30 && Element.active=='true')
console.log(over30Active);


// How would you convert an array of objects into a query string for a URL?
  console.log(Object.entries(users));

  const userdata=Object.keys(users).forEach(key=>{
    let value=users[key];
  console.log(value);
});
// console.log('userdata',userdata);
// How would you extract unique values from an array of objects based on a particular field?
// How do you group an array of objects based on a specific key (e.g., by category)?
// How would you implement pagination in an array of objects?
// Given a dataset, how would you calculate the average of a particular property in an array of objects?
// How would you implement a method to remove an item from an array of objects based on a specific condition?
// How would you calculate the number of occurrences of a specific property value in an array of objects?
// Given a list of products, how would you group them by category in JavaScript?
// Write a function that merges two objects and adds their properties together if they share the same key.

co