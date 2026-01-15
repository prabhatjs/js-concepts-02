// Objects in JavaScript are collections of key/value pairs. The values can consist of properties and methods,
// and may contain all other JavaScript data types, such as strings, numbers, and Booleans.

const emp={
    name:"Prabhat",
    age:31,
    school:"GJVM",
};

// Object.keys() creates an array containing the keys of an object.

const keys=Object.keys(emp);
console.log(keys);//return array and itrate this array

// As Object.keys converts your object’s keys into an array of keys, the forEach() array method can be used to
//  iterate through the keys and values.

Object.keys(emp).forEach(key=>{
    let value=emp[key];
    console.log(value);
});
// Object.keys is also useful for checking the length of the converted array using the length property.


// Object.values() creates an array containing the values of an object.

let val=Object.values(emp);
console.log(val);//return array of objetc value



const data={"btcinr":{"base_unit":"btc","quote_unit":"inr","low":"5656600.0","high":"5656600.0","last":"5656600.0","type":"SPOT","open":"5656600","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"BTC/INR"},
"xrpinr":{"base_unit":"xrp","quote_unit":"inr","low":"51.399","high":"51.399","last":"51.399","type":"SPOT","open":"51.399","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"XRP/INR"},
"ethinr":{"base_unit":"eth","quote_unit":"inr","low":"303000.0","high":"303000.0","last":"303000.0","type":"SPOT","open":"303000","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ETH/INR"},
"trxinr":{"base_unit":"trx","quote_unit":"inr","low":"11.6402","high":"11.6402","last":"11.6402","type":"SPOT","open":"11.6402","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"TRX/INR"},
"eosinr":{"base_unit":"eos","quote_unit":"inr","low":"51.94","high":"51.94","last":"51.94","type":"SPOT","open":"51.94","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"EOS/INR"},
"zilinr":{"base_unit":"zil","quote_unit":"inr","low":"1.53","high":"1.53","last":"1.53","type":"SPOT","open":"1.53","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ZIL/INR"},
"batinr":{"base_unit":"bat","quote_unit":"inr","low":"17.037","high":"17.037","last":"17.037","type":"SPOT","open":"17.037","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"BAT/INR"},
"zrxinr":{"base_unit":"zrx","quote_unit":"inr","low":"31.78","high":"31.78","last":"31.78","type":"SPOT","open":"31.78","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ZRX/INR"},
"reqinr":{"base_unit":"req","quote_unit":"inr","low":"10.25","high":"10.25","last":"10.25","type":"SPOT","open":"10.25","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"REQ/INR"},
"nulsinr":{"base_unit":"nuls","quote_unit":"inr","low":"108.0","high":"108.0","last":"108.0","type":"SPOT","open":108.0,"volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"NULS/INR"},
"icxinr":{"base_unit":"icx","quote_unit":"inr","low":"13.562","high":"13.562","last":"13.562","type":"SPOT","open":"13.562","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ICX/INR"},
"omginr":{"base_unit":"omg","quote_unit":"inr","low":"25.709","high":"25.709","last":"25.709","type":"SPOT","open":"25.709","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"OMG/INR"},
"iostinr":{"base_unit":"iost","quote_unit":"inr","low":"0.58","high":"0.58","last":"0.58","type":"SPOT","open":"0.58","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"IOST/INR"},
"dentinr":{"base_unit":"dent","quote_unit":"inr","low":"0.086","high":"0.086","last":"0.086","type":"SPOT","open":"0.086","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"DENT/INR"},
"hotinr":{"base_unit":"hot","quote_unit":"inr","low":"0.167","high":"0.167","last":"0.167","type":"SPOT","open":"0.167","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"HOT/INR"},
"funinr":{"base_unit":"fun","quote_unit":"inr","low":"0.35","high":"0.35","last":"0.35","type":"SPOT","open":"0.35","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"FUN/INR"},
"usdtinr":{"base_unit":"usdt","quote_unit":"inr","low":"88.01","high":"88.01","last":"88.01","type":"SPOT","open":"88.01","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"USDT/INR"},
"wrxinr":{"base_unit":"wrx","quote_unit":"inr","low":"14.4","high":"14.4","last":"14.4","type":"SPOT","open":"14.4","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"WRX/INR"},
"maticinr":{"base_unit":"matic","quote_unit":"inr","low":"48.2","high":"48.2","last":"48.2","type":"SPOT","open":"48.2","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"MATIC/INR"},
"bchinr":{"base_unit":"bch","quote_unit":"inr","low":"33701.0","high":"33701.0","last":"33701.0","type":"SPOT","open":"33701","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"BCH/INR"},
"bnbinr":{"base_unit":"bnb","quote_unit":"inr","low":"50001.0","high":"50001.0","last":"50001.0","type":"SPOT","open":"50001","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"BNB/INR"},
"chzinr":{"base_unit":"chz","quote_unit":"inr","low":"2.5","high":"2.5","last":"2.5","type":"SPOT","open":2.5,"volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"CHZ/INR"},
"oneinr":{"base_unit":"one","quote_unit":"inr","low":"1.36","high":"1.36","last":"1.36","type":"SPOT","open":"1.36","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ONE/INR"},
"yfiinr":{"base_unit":"yfi","quote_unit":"inr","low":"535505.0","high":"535505.0","last":"535505.0","type":"SPOT","open":"535505","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"YFI/INR"},
"uniinr":{"base_unit":"uni","quote_unit":"inr","low":"718.61","high":"718.61","last":"718.61","type":"SPOT","open":"718.61","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"UNI/INR"},
"linkinr":{"base_unit":"link","quote_unit":"inr","low":"1212.97","high":"1212.97","last":"1212.97","type":"SPOT","open":"1212.97","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"LINK/INR"},
"sxpinr":{"base_unit":"sxp","quote_unit":"inr","low":"23.1","high":"23.1","last":"23.1","type":"SPOT","open":"23.1","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"SXP/INR"},
"adainr":{"base_unit":"ada","quote_unit":"inr","low":"39.1036","high":"39.1036","last":"39.1036","type":"SPOT","open":"39.1036","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ADA/INR"},
"atominr":{"base_unit":"atom","quote_unit":"inr","low":"580.0","high":"580.0","last":"580.0","type":"SPOT","open":"580","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ATOM/INR"},
"xlminr":{"base_unit":"xlm","quote_unit":"inr","low":"9.28","high":"9.28","last":"9.28","type":"SPOT","open":"9.28","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"XLM/INR"},
"fetinr":{"base_unit":"fet","quote_unit":"inr","low":"127.002","high":"127.002","last":"127.002","type":"SPOT","open":"127.002","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"FET/INR"},
"zecinr":{"base_unit":"zec","quote_unit":"inr","low":"2772.58","high":"2772.58","last":"2772.58","type":"SPOT","open":"2772.58","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ZEC/INR"},
"dogeinr":{"base_unit":"doge","quote_unit":"inr","low":"10.6306","high":"10.6306","last":"10.6306","type":"SPOT","open":"10.6306","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"DOGE/INR"},
"dotinr":{"base_unit":"dot","quote_unit":"inr","low":"565.02","high":"565.02","last":"565.02","type":"SPOT","open":"565.02","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"DOT/INR"},
"vetinr":{"base_unit":"vet","quote_unit":"inr","low":"2.76718","high":"2.76718","last":"2.76718","type":"SPOT","open":"2.76718","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"VET/INR"},
"crvinr":{"base_unit":"crv","quote_unit":"inr","low":"25.34","high":"25.34","last":"25.34","type":"SPOT","open":"25.34","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"CRV/INR"},
"reninr":{"base_unit":"ren","quote_unit":"inr","low":"4.38","high":"4.38","last":"4.38","type":"SPOT","open":"4.38","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"REN/INR"},
"enjinr":{"base_unit":"enj","quote_unit":"inr","low":"18.18","high":"18.18","last":"18.18","type":"SPOT","open":"18.18","volume":"0","sell":"0.0","buy":"0.0","at":1727329628,"name":"ENJ/INR"}}


const crptodata=Object.keys(data).forEach(val=>{
    let value=data[val];
    console.log(value.base_unit,value.quote_unit,value.low,value.high);
});
// console.log(crptodata);


// Object.entries() creates a nested array of the key/value pairs of an object.

const entries=Object.entries(data);
console.log(entries[0]);//return array.


// Object.assign()
// Object.assign() is used to copy values from one object to another.

// We can create two objects, and merge them with Object.assign().




//find unique data 

const dataEmpl = [
    { id: 1, name: "Alice", city: "New York" },
    { id: 2, name: "Bob", city: "Los Angeles" },
    { id: 3, name: "Charlie", city: "New York" },
    { id: 4, name: "David", city: "Chicago" },
    { id: 5, name: "Eve", city: "Los Angeles" }
  ];

  const citys=[...new Set(dataEmpl.map(item=>item.city))];
  console.log(citys);


  let array1=[1,2,3,4,5,6,7,78,8,9,99,100];

  array1.filter