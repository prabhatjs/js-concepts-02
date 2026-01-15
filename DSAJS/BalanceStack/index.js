function isBalanced(s) {
    // Stack to hold opening brackets
    const stack = [];
    
    // Map to store matching pairs of parentheses
    const pairs = {
        '(': ')',
        '{': '}',
        '[': ']'
    };
    
    // Iterate through the string
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        // If it's an opening bracket, push it to the stack
        console.log("char-->1 ",pairs[char])
        console.log("char--> ",char)
        if (pairs[char]) {
            stack.push(char);
        }
        // If it's a closing bracket
        else {
            // Check if the stack is empty or if the top of the stack doesn't match the closing bracket
            if (!stack.length || pairs[stack.pop()] !== char) {
                return false;  // Not balanced
            }
        }
    }
    
    // If the stack is empty, all brackets are balanced
    return stack.length === 0;
}

// Test cases
console.log(isBalanced("{[()()]}"));  // Output: true
// console.log(isBalanced("{[(])}"));    // Output: false
// console.log(isBalanced("(((())))"));  // Output: true
// console.log(isBalanced("({[}])"));    // Output: false
