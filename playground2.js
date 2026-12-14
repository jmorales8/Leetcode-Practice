let rocks = 2
const bruh = new Map()
bruh.set(2,1)
bruh.set(3,2)
bruh.set(5,4)
bruh.set("sv", 4)

console.log(bruh, bruh.get("sv"))
bruh.set("sv", bruh.get(0))
console.log(bruh, bruh.get("sv"))

let s = "abBA";

console.log(s.slice(1,2)); // B
console.log(s.slice(2,3)); 