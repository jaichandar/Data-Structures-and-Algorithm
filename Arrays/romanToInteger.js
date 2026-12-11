const romanToInt = (str) => {
    const romanHash = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };
    let i = 0;
    let sum = 0;
    while (i < str.length) {
        const currentValue = romanHash[str[i]];
        const nextValue = romanHash[str[i + 1]];
        if (currentValue < nextValue) {
            sum += (nextValue - currentValue)
            i += 2;
        } else {
            sum += currentValue;
            i++;
        }
    }
    return sum;
}

const result = romanToInt('MCMXCIV');
console.log(result);