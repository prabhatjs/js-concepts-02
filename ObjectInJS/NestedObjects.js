// How do you access a nested property in an object?


const students = [
    {
      name: "John",
      age: 18,
      address: {
        street: "123 Main St",
        city: "New York",
        zip: "10001"
      },
      contact: {
        phone: "555-1234",
        email: "john@example.com"
      }
    },
    {
      name: "Alice",
      age: 20,
      address: {
        street: "456 Oak Ave",
        city: "Los Angeles",
        zip: "90001"
      },
      contact: {
        phone: "555-5678",
        email: "alice@example.com"
      }
    },
    {
      name: "Bob",
      age: 22,
      address: {
        street: "789 Pine Rd",
        city: "Chicago",
        zip: "60601"
      },
      contact: {
        phone: "555-8765",
        email: "bob@example.com"
      }
    },
    {
        name: "ram",
        age: 22,
        address: {
          street: "789 Pine Rd",
          city: "Chicago",
          zip: "60601"
        }
      }
  ];
  
//   const userdata=students.forEach(student=>{
//     console.log(student.contact.phone);
//   })

//   students.map((value)=>console.log(value.contact.phone));



// How would you safely access a nested property using optional chaining (?.)?
const userdatats=students.forEach(student=>{
    console.log(student?.contact?.phone);
  })

  students.map((value)=>console.log(value?.contact?.phone));



// How would you transform nested objects into flat objects?



// How can you deep clone a nested object?

const nestedObject = {
    name: "John",
    address: {
      street: "123 Main St",
      city: "New York"
    },
    hobbies: ["reading", "coding"],
    birthDate: new Date('2000-01-01')
  };
  
  const clonedObject = structuredClone(nestedObject);
  
  console.log(clonedObject.address.city="Prabhat");
  console.log(nestedObject);




// How can you loop through all properties, including nested ones, of an object?