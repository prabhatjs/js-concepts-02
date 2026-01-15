// done--Combining Arrays and Objects:

// done--How can you transform an object into an array of its key-value pairs?

// In JavaScript, you can transform an object into an array of its key-value pairs 
// using the Object.entries() method. This method returns an array where each element is an array itself, 
// containing two elements: the first element is the key, and the second element is the value of the object.

const user={
        id: 1,
        name: "Alice Johnson",
        age: 28,
        email: "alice.johnson@example.com",
        city: "New York",
        active: true

};

//change object into Array;

    const keyvalue=Object.entries(user);
    console.log(keyvalue[1]);


// done--How would you convert an array into an object with specific properties as keys?
    

// done--How can you extract specific properties from an array of objects using map()?
// done--how would you group data from an array of objects by a specific property?
// done--How would you aggregate values of specific properties in an array of objects?