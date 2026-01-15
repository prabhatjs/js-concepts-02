function Stock(arr){
    //first profit 0
    let profit=0;
    // minimum price leliya arr[0]
    let minprice=arr[0];

    for(let i=0;i<arr.length;i++){
        //check  min value
        if(arr[i]<minprice)
        {
            //agr arr[i] ki value minimum mile to minimum price chanage kr denge
            minprice=arr[i];
        }
        //
        profit=Math.max(profit,arr[i]-minprice)
    }
    return profit;

}

let arr=[7,1,5,3,6,4];
console.log(Stock(arr));