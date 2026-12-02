
var reverse = function(x) {
    let reversed = 0;

    while (x !== 0) {
        let digit = x % 10;
        x = Math.trunc(x / 10);

        if (reversed > 214748364 || 
            (reversed === 214748364 && digit > 7)) {
            return 0;
        }

        if (reversed < -214748364 || 
            (reversed === -214748364 && digit < -8)) {
            return 0;
        }

        reversed = reversed * 10 + digit;
    }

    return reversed;
};
