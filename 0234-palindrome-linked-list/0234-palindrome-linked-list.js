var isPalindrome = function(head) {

    let arr = [];
    let current = head;

    // Store linked list values in an array
    while (current !== null) {
        arr.push(current.val);
        current = current.next;
    }

    // Compare first and last elements
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {

        if (arr[left] !== arr[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};