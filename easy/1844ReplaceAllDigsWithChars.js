var replaceDigits = function(s) {
  const alphabet = " abcdefghijklmnopqrstuvwxyz"
  for(let i = 0; i < s.length; i++) {
    if(i % 2 == 1) {
      const currLetter = alphabet.indexOf(s[i - 1])
      s = s.slice(0,i) + alphabet[currLetter + Number(s[i])] + s.slice(i+1, s.length)
    }
  }
  return s
};

console.log(replaceDigits("a1c1e1"))
console.log(replaceDigits("a1b2c3d4e"))