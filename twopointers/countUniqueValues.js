const countUniqueValues = (array) => {
  if (!array.length) return 0;
  let i = 0;
  let j = 1;
  while (j < array.length) {
    if (array[i] !== array[j]) {
      i++;
      array[i] = array[j];
    }
    j++; 
  }
  return i + 1;
}

const result = countUniqueValues([-2,-1,-1,0,1]);
console.log(result);