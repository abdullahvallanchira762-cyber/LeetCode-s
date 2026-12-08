var containsDuplicate = function(nums) {
    let unique = new Set(nums);

    if (unique.size !== nums.length) {
        return true;
    } else {
        return false;
    }
};

// Test cases
console.log(containsDuplicate([1, 2, 3, 1])); 
// true

console.log(containsDuplicate([1, 2, 3, 4])); 
// false

console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); 
// true