// Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.

// You must write an algorithm with O(log n) runtime complexity.
// Example 1:

// Input: nums = [1,3,5,6], target = 5
// Output: 2
// Example 2:

// Input: nums = [1,3,5,6], target = 2
// Output: 1
// Example 3:

// Input: nums = [1,3,5,6], target = 7
// Output: 4

function findTaregtIndex(arr,target){
    let firstIndex=0,findmid;
   let lastInex=arr.length-1;
    while(lastInex>=firstIndex)
        {
         findmid=Math.floor((firstIndex+lastInex)/2);
         console.log(findmid);
        if(arr[findmid]===target)
        {
            return findmid;
        }else if(arr[findmid]>target  )
            {
            lastInex=findmid-1;
        }else{
            firstIndex=findmid+1;
        }
    }
    return firstIndex;
}
let nums = [1,3,5,6], target = 4;
console.log(findTaregtIndex(nums,target))
