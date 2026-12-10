const closestToZero = (arr) => {
    let closest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        const value1 = Math.abs(closest);
        const value2 = Math.abs(arr[i]);
        if (value1 < value2) {
            closest = arr[i];
        }
    }

    if (closest < 0 && arr.includes(Math.abs(closest))) {
        return Math.abs(closest);
    } else {
        return closest;
    }
}

const result = closestToZero([-4,-2,1,4,8]);
console.log(result);