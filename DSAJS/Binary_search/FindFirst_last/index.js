// //find first and last index of given taget

// function findFirstLast(arr,target){
//     let firstEle=0;
//     let lastEle=arr.length-1;
//     let resutl=[-1,-1];
//     while(firstEle<lastEle){
//         mid=Math.floor(firstEle+lastEle/2);
//         if(arr[mid]===target){
             
//         }
//     }
// }


// Problem Explanation
// Given a sorted array and a target value, we need to find:

// The first index where the target value occurs.
// The last index where the target value occurs.
// If the target value doesn't exist in the array, we return -1 for both the first and last index.

// Key Points:
// Binary Search is typically used in sorted arrays to search for elements in 
// 𝑂(log𝑛)
// O(logn).
// In this problem, we need to slightly modify the standard binary search to find 
// both the first and last occurrence of the target value.

// High-level Approach:
// Find the first occurrence of the target value:

// Perform a binary search, but instead of stopping when the target is found, continue searching in the left half to check if there are earlier occurrences of the target.
// Find the last occurrence of the target value:

// Perform another binary search, but this time, when the target is found, continue searching in the right half to check if there are later occurrences of the target.
// Detailed Explanation:
// Step 1: Binary Search for the First Index
// Initialize two pointers, left and right, to represent the boundaries of the array (i.e., left = 0 and right = n - 1 where n is the length of the array).
// Repeat the following steps until left <= right:
// Compute the middle index: mid = left + (right - left) / 2.
// If the middle element arr[mid] is equal to the target:
// Check if it’s the first occurrence: If mid == 0 or arr[mid - 1] != target, then mid is the first occurrence, 
// and you can return it.
// If arr[mid - 1] == target, then the target might have appeared earlier, so move the right pointer 
// to mid - 1 to search in the left half.
// If arr[mid] < target, move the left pointer to mid + 1 (search in the right half).
// If arr[mid] > target, move the right pointer to mid - 1 (search in the left half).
// Step 2: Binary Search for the Last Index
// Initialize two pointers, left and right, to represent the boundaries of the array (i.e., left = 0 and right = n - 1 where n is the length of the array).
// Repeat the following steps until left <= right:
// Compute the middle index: mid = left + (right - left) / 2.
// If the middle element arr[mid] is equal to the target:
// Check if it’s the last occurrence: If mid == n - 1 or arr[mid + 1] != target, then mid is the last occurrence, and you can return it.
// If arr[mid + 1] == target, then the target might have appeared later, so move the left pointer to mid + 1 to search in the right half.
// If arr[mid] < target, move the left pointer to mid + 1 (search in the right half).
// If arr[mid] > target, move the right pointer to mid - 1 (search in the left half).
// Step 3: Edge Cases
// If the target is not present in the array, both searches will return -1, which is the expected output.
// If the target appears only once, the first and last indices will be the same.
// If the target appears multiple times, the binary searches will return the first and last indices accordingly.
// Time Complexity:
// Each binary search (for the first and last occurrence) runs in 

// Therefore, the overall time complexity of finding both indices is 

// Space Complexity:
// The space complexity is 
// because we are only using a constant amount of extra space for the pointers and variables.
// Algorithm Summary:
// Perform binary search to find the first index of the target:
// If found, continue searching in the left half.
// Stop when the first occurrence is found.
// Perform binary search to find the last index of the target:
// If found, continue searching in the right half.
// Stop when the last occurrence is found.
// Return the first and last indices. If not found, return -1 for both.
// Example Walkthrough:
// Let’s consider an example sorted array:

// plaintext
// Copy code
// arr = [1, 2, 4, 4, 4, 5, 6]
// target = 4
// Binary Search for First Index:

// Start with left = 0 and right = 6.
// Compute mid = 3 (arr[3] = 4).
// Check if this is the first occurrence. Since arr[2] != 4, return mid = 3 as the first index.
// Binary Search for Last Index:

// Start with left = 0 and right = 6.
// Compute mid = 3 (arr[3] = 4).
// Check if this is the last occurrence. Since arr[4] == 4, continue searching in the right half (move left = 4).
// Compute mid = 5 (arr[5] = 5).
// Check if this is the last occurrence. Since arr[4] != 4, return mid = 4 as the last index.
// Thus, the result would be:

// First index = 2
// Last index = 4
// Conclusion:
// Using binary search for the first and last occurrence of a target value in a sorted array provides an efficient 
// solution. This approach works by modifying the typical binary search to continue searching in one direction (left or right) until the first or last occurrence is found.



