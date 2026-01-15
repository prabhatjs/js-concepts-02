// Array destructuring is a concise and readable way of extracting values from arrays and assigning them 
// to variables in one statement.

let arr=[1,2,3,4,5,6,7];

const [a,b,c,d,e,f,g]=arr;

console.log(a,b,c,d,e,f,g);
// 1 2 3 4 5 6 7

const [x,y,...rest]=arr;
console.log(x,y,rest);// 1 2 [ 3, 4, 5, 6, 7 ]

// destructuring in array loop nested array
const arrlen = [[1, 2], [3, 4], [5, 6]];

for (let [p,q] of arrlen){
    console.log(p,q);
}


//How do you assign default values while destructuring an array?
//If you don't have a value for an element in the array (e.g., when the array is shorter than the destructured variables),
//you can provide default values to prevent undefined assignments.
const [a1,b1,c1=2,d1=4,e1,f1,g1,h1=24,i1=21]=arr;
console.log(a1,b1,c1,d1,e1,f1,h1,i1);


//object destructuring

const person={
    name:"PRABHAT",
    lastName:"YADAV",
    age:28,
    company:'JPL'
}

const {name:ename}=person;

console.log(ename);
//given default value 

const {sal=3000}=person;

console.log(sal);
//nested object Can you destructure nested arrays or objects? Provide an example.
const eployee={
    name:'Ram',
    lastName:'Rangela',
    address:
    {
        city:"Kanpur",
        zipcode:201890,
        state:'UP'
    }
};

const {address:{city:empcity,zipcode:empzip,state:empstate}}=eployee;

console.log(empcity,empzip,empstate);


//loop over object and destructure

const users = [
    { id: 1, name: "Alice", age: 30 },
    { id: 2, name: "Bob", age: 25 }
  ];

  users.forEach(({name,age,address='Kanpur'})=>{
        console.log(name,address,age +' year old')
  });