// What is the forEach() method used for in arrays
// ------------------use case---------
// Modifying Elements (Without Creating a New Array)
// Summing Elements in an Array
// Manipulating Object Arrays
// Performing an Action Based on a Condition

// array.forEach(function(element, index, array) {
//     // body of function
//   });
  const number=[1,2,3,4,5,6];
  number.forEach((element,index,arr)=>{
    arr[index]=element*3
  });
  console.log(number);

//workwith object and modify object-----------------------------------------------------------------------

const users = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 },
  ];

  users.forEach(user=>{
    user.isActive='true';
  })
  console.log(users);


// ---------------What is the some() method in arrays? How does it work?------------------------------

//   the some method checks if any array element pass a test.
//   The some() method executes the callback function once for each array element.

  const ages=[10,10,1,10,11];
    console.log(ages.some(checkage));
    function checkage(age){
    return age>18
  }

// How does every() method work in arrays?----------------
// The .every() method in JavaScript is used to check if all elements in an array pass a certain test (provided as a function). 
// It returns true if every element satisfies the condition, and false otherwise.

  const numbers=[1,2,2,3,4,5,6,7,8,9,10];
  const value=number.every(num=>num>3);
  console.log(value);

// "every":
// Returns true if all elements in the array satisfy the provided test function, otherwise returns false.
// "some":
// Returns true if at least one element in the array satisfies the provided test function, otherwise returns false. 


// How does the find() method work in arrays?
  
const find=numbers.find(vale=>vale>5);
console.log('find '+find);


// What is the includes() method in arrays?