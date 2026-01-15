function movezer(arr){
    let i=0,j=0
    for(i=0;i<arr.length;i++){
        if(arr[i]!==0){
            [arr[i],arr[j]]=[arr[j],arr[i]];
            j++;
        }
    }
    return arr;

}

let arr=[0, 1, 2, 0, 3, 4, 0];
console.log(movezer(arr));