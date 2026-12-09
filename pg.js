let fart = "(u(love)i)"
for(let i = 0; i < fart.length; i++) {
  if(fart[i] == ")") {
    let currString = ""
    let j = i - 1;
    while (fart[j] != "(") {
      currString += fart[j]
      j -= 1
    }
    fart = fart.slice(0, j) + currString + fart.slice(i+1)
    i -= 2
  }
}
console.log(fart)