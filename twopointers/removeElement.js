const removeElement = (nums, val) => {
    let i = 0;
    for (let j = 0; j < nums.length; j++) {
        const value = nums[j];
        if (value !== val) {
            nums[i] = nums[j];
            i++;
        }
    }
    for (let k = i; k < nums.length; k++) {
        nums[k] = '_'
    }
    return i;
}

const result = removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2);
console.log(result);
