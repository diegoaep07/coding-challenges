const reverseStr = (str = '') => {
  return String(str.split('').reverse().join(''))
}

console.log(reverseStr('123'))
