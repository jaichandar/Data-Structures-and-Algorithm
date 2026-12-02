const moveZeros = (nums) => {
  let i = 0;
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== 0) {
      const temp = nums[j];
      nums[j] = nums[i];
      nums[i] = temp;
      i++;
    }
  }
  return nums;
}

const result = moveZeros([0,1,0,3,12]);
console.log(result);