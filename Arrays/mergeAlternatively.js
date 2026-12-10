const mergeAlternately = (word1, word2) => {
  let result = [];
  word1 = word1.split('');
  word2 = word2.split('');

  let arr = word1.length > word2.length ? word1 : word2;

  for (let i = 0; i < arr.length; i++) {
    result.push(word1[i]);
    result.push(word2[i]);
  }

  return result.join('');
}

const result = mergeAlternately('abcd', 'pq');
console.log(result);