const sumZero = (array) => {
  let left = 0;
  let right = array.length - 1;
  while (left < right) {
    const sum = array[left] + array[right];
    if (sum === 0) {
      return [left, right];
    }
    if (sum > 0) {
      right--;
    } else {
      left++;
    }
  }
  return undefined;
}

const result = sumZero([-4, -3, -2, 1, 5, 10]);
console.log(result);