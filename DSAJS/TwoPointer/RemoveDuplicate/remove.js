//Remove Duplicates from Sorted Array
function remove(arr){
let i=0,count=0;
for(let j=1;j<arr.length;j++){
    //agr i or j equal nhi h to i vala pointer ange jyega and same hai to j vala pointer ange jayega
    if(arr[i]!=arr[j]){
        i++;
        arr[i]=arr[j];
    }
}
return i+1;
}
let arr=[0,0,5,5,4]
console.log(remove(arr));
