const userMap = new Map();
console.log(userMap.size)
// Add key-value pairs with .set()
userMap.set("name", "Alex");
userMap.set(1, "ID Number");

// Retrieve a value with .get()
console.log(userMap.get("name"), userMap.size); // "Alex"

for(let [key, value] of userMap) {
  console.log(key, value)
}

let fart = "deeznutsREbruh"
fart = fart.slice(0, 8) + "A" + fart.slice(9, fart.length)
console.log(fart, fart.slice(0, 8))
