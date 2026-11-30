const isPalindrome = (s) => {
  const nstr = normalize(s);
  let left = 0;
  let right = nstr.length - 1;

  while (left <= right) {
    if (nstr[left] !== nstr[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

const normalize = (str) => {
  let nstr = '';
  for (let i = 0; i < str.length; i++) {
    const charCode = str[i].toLowerCase().charCodeAt();
    if ((charCode >= 97 && charCode <= 122) || (charCode >= 48 && charCode <= 57)) {
      nstr += str[i].toLowerCase();
    }
  }
  return nstr;
}
const result = isPalindrome('p');
console.log(result);