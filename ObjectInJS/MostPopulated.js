
const states = [
    {
      "id": 1,
      "name": "California",
      "cities": [
        { "id": 101, "name": "Los Angeles", "population": 3980400 },
        { "id": 102, "name": "San Francisco", "population": 870887 },
        { "id": 103, "name": "San Diego", "population": 1425976 }
      ]
    },
    {
      "id": 2,
      "name": "Texas",
      "cities": [
        { "id": 201, "name": "Houston", "population": 2328000 },
        { "id": 202, "name": "Dallas", "population": 1343000 },
        { "id": 203, "name": "Austin", "population": 964254 }
      ]
    },
    {
      "id": 3,
      "name": "New York",
      "cities": [
        { "id": 301, "name": "New York City", "population": 8419600 },
        { "id": 302, "name": "Buffalo", "population": 258612 },
        { "id": 303, "name": "Rochester", "population": 211328 }
      ]
    }
  ];
  

  function findmostpopulated(states){
    let mostpop=null;
    states.forEach((state)=>{
        //console.log(state.cities);//return multiple objects
        state.cities.map((city)=>{
            console.log(city.population);
            if(!mostpop||city.population>mostpop.population){
                mostpop=city;
            }
        })
    })
    return mostpop;
}

const result=findmostpopulated(states);
console.log(result)

