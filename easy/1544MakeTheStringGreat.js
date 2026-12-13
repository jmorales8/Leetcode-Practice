var makeGood = function (s) {
  for(let i = 1; i < s.length; i++) {
    if(  s[i].toLowerCase() === s[i - 1].toLowerCase() &&
    s[i] !== s[i - 1]) {
      const curr = i
      i = 0
      s = s.slice(0, curr - 1) + s.slice(curr + 1, s.length)
    }
  }
  if(s == "") console.log("empty string")
  return s;
};

console.log(makeGood("leEeetcode"));
console.log(makeGood("abBAcC"));
console.log(makeGood("Pp"));
console.log(makeGood("s"));
console.log(makeGood("RLlr"));
console.log(makeGood("qFxXfQo"));



