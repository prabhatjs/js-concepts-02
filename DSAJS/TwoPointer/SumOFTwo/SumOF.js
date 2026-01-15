//Find Two Numbers that Add Up to a Given Sum
//Container with Most Water
//Find the Pair with the Smallest Difference
//Three Sum (Triplets with Zero Sum)
//Merge Two Sorted Arrays
//Find All Pairs in an Array that Sum to a Target Value
//Find the Subarray with Maximum Sum (Kadane’s Algorithm)
//Valid Palindrome (Check if a String is a Palindrome)
//Find the Longest Subarray with Sum Less than or Equal to a Target
function sumof(arr,target){
// If the sum is equal to k, you have found the pair.
// If the sum is less than k, move the left pointer to the right to increase the sum.
// If the sum is greater than k, move the right pointer to the left to decrease the sum.
let pointerLeft=0;
let pointerRight=arr.length-1;
let sum=0;
//itreation leftpoint is less then right pointer sorted array;
while(pointerLeft<pointerRight){
    sum=arr[pointerLeft]+arr[pointerRight];
    if(sum===target){
        return [pointerLeft,pointerRight]
    }
    else if(sum<target)
    {
      pointerLeft++
    }
    else{
        pointerRight--;
    }
}
return null;
}

let arr = [2, 7, 11, 15], k = 26
console.log(sumof(arr,k));