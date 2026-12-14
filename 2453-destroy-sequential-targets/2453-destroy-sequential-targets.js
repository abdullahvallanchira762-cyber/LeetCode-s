
var destroyTargets = function(nums, space) {

    let map = new Map();

    // Step 1: Count targets with the same remainder
    for (let num of nums) {

        let remainder = num % space;

        map.set(
            remainder,
            (map.get(remainder) || 0) + 1
        );
    }

    // Step 2: Find the maximum frequency
    let maxCount = 0;

    for (let count of map.values()) {
        maxCount = Math.max(maxCount, count);
    }

    // Step 3: Find the smallest number
    // belonging to a group with maximum frequency
    let answer = Infinity;

    for (let num of nums) {

        let remainder = num % space;

        if (map.get(remainder) === maxCount) {
            answer = Math.min(answer, num);
        }
    }

    return answer;
};
