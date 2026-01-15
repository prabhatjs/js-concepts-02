function arrswap(arr){
    let len=arr.length;
    for(let i=0;i<Math.floor(len/2);i++){
        [arr[i], arr[len - i - 1]] = [arr[len - i - 1], arr[i]];
    }
    return arr;
}

console.log(arrswap([1,2,3,4,5,6,7]));


