const removeDuplicates = (nums) => {
  let left = 0;
  let right = 1
  while (right < nums.length) {
    if (nums[left] !== nums[right]) {
      left++;
      nums[left] = nums[right];
    }
    right++;
  }
  for (let i = left + 1; i < nums.length; i++) {
    nums[i] = '_'
  }
  return left + 1;
}

const result = removeDuplicates([0,0,1,1,1,2,2,3,3,4]);
console.log(result);