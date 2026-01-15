
// How would you store a date in an object?

    const person={
        dob:'01-01-1978'
    }
    const emp={
        JOINDate:new Date('11-jul-2021')
    }
    const eventhappen={
        eventDate:new Date().toLocaleTimeString()//
    }
    console.log(eventhappen.eventDate);//12:47:04 pm

    console.log('JOINDate - '+emp.JOINDate);//Sun Jul 11 2021 00:00:00 GMT+0530 (India Standard Time)
    console.log('DOB- ' +person.dob);//print date 01-01-1978
    let ajkidate=new Date();
    console.log(ajkidate);//with time stamp


    //Date with year, month, day, hours, minutes, seconds, milliseconds:

        const custamdate=new Date(2025, 0, 12, 14, 30, 0);
        console.log(custamdate);

        console.log(custamdate.getFullYear());
        console.log(custamdate.getDay());//(0-6, Sunday-Saturday)
        console.log(custamdate.getDate())
// How would you format a date in an object in JavaScript?



// How would you calculate the difference between two dates stored in an array of objects?
let date1 = new Date('2025-01-30');
let date2 = new Date('2025-02-20');

const differencebe=date2-date1;
console.log('diffrence day '+ differencebe/(24*1*60*60*1000))//hour ,minut,second,milisecond


let events = [
    { name: "Event 1", date: new Date('2025-01-30') },
    { name: "Event 2", date: new Date('2025-02-10') }
  ];

  const d1=events[0].date;
  const d2=events[1].date;

  const diff=d2-d1;
  console.log(diff/(24*1*60*60*1000));

// How would you convert a string to a date in JavaScript?
  let dateString='30-Jan-2025';
  const cnverdate=new Date(dateString);
  console.log(cnverdate.toLocaleDateString());
  console.log(cnverdate);

// How would you sort an array of objects based on date values?


let eventss = [
    { name: "Event 1", date: new Date('2025-01-30') },
    { name: "Event 2", date: new Date('2025-01-11') },
    { name: "Event 3", date: new Date('2025-01-12') },
    { name: "Event 4", date: new Date('2025-01-15') },
    { name: "Event 5", date: new Date('2025-01-16') },
    { name: "Event 6", date: new Date('2025-01-01') },
    { name: "Event 7", date: new Date('2025-01-19') }
  ];
const datedata=Object.keys(eventss).forEach(val=>{
    const sort=eventss[val].date;
    
});
console.log(datedata);

const sortdate=eventss.sort((a,b)=>
    new Date(a.date)-new Date(b.date)
)
console.log(sortdate);

const studentData=[
    {name:'Prabhat',age:10},
    {name:'Ram',age:19},
    {name:'Adarsh',age:24},
    {name:'Nafar',age:29},
    {name:'Shayam',agr:19}
    ]

    //sort data age wise

    const std=studentData.sort((a,b)=>a.age-b.age);
    console.log(std);