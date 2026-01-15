function margeTwo(arr1,arr2){
    let i=0,j=0;
    let newarr=[];
    let lastnonzero=arr1.length-arr2.length;
    while(i<lastnonzero && j<arr2.length){
        if(arr1[i]<arr2[j] ){
            newarr.push(arr1[i]);
            i++;
        }
        else{
            newarr.push(arr2[j]);
            j++
        }
    }
    //if arr1 still hass element left add them to the merged array 
    while (i <lastnonzero ) {
        newarr.push(arr1[i]);
        i++;
    }
    // // If arr2 still has elements left, add them to the merged array
    while (j <arr2.length ) {
        newarr.push(arr2[j]);
        j++;
    }
    return newarr;
}
let Array1= [1,2,3,0,0,0]
let Array2= [2,5,6]
const num=margeTwo(Array1,Array2);
console.log(num);
