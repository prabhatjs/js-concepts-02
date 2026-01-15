// Move Zeroes
// Given an array of integers, move all zeros to the end
// of the array without changing the order of the non-zero elements.

function MmoveZero (arr){
    let i=0;
    let j=0;
    for(i=0;i<arr.length;i++){
        if(arr[i]!=0){
            arr[j]=arr[i]
             console.log(i!==j);
             if (i !== j) {  // Only move the zero to the right if i and j are not the same
            //     console.log("00"-arr[i]);
                arr[i] = 0;  // Set the current position to zero
             }
            j++;  
        }
       
    }
    return arr;
}
let arr=[0, 1, 2, 0, 3, 4, 0];
console.log(MmoveZero(arr));