function function1(callback){
    callback();
}

function mesgFun(){
    console.log("hello");
}

function1(mesgFun);


// function mesga1(callback){
//     console.log("Callback 1 is running...");
//     callback(callback2)
// }
// function callback2(callback){
//     console.log("callback 2 is runnig...");
//     callback(callback3);

// }

// function callback3(){
//     console.log('Callback 3 is runing');
// }

// mesga1(callback2);


function callback1(callback) {
    console.log("Callback 1 is running...");
    callback(callback2);  // Pass callback2 to callback1
  }
  
  function callback2(callback) {
    console.log("Callback 2 is running...");
    callback(callback3);  // Pass callback3 to callback2
  }
  
  function callback3() {
    console.log("Callback 3 is running...");
  }
  
  callback1(callback2);