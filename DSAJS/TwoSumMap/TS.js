function twosum(arr,target){
    //map...
    const map=new Map();
    for(let i=0;i<arr.length;i++){
        //find first diffrence target or array ki value se
        let diff=target-arr[i];
        //check diffrene is present in map or not if not then else condition work 
        if(map.has(diff)){
            return [map.get(diff),i];
        }
        //value does not exist then store
        map.set(arr[i],i);
    }
    return null;
}

let arr=[1,3,4,56,44,55,2,9];
let target=7;
console.log(twosum(arr,target));