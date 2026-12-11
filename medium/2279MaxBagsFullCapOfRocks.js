var maximumBags = function(capacity, rocks, additionalRocks) {
  const capacityLimit = new Map();
  let maxBags = 0
  for(let i = 0; i < capacity.length; i++) {
    if(capacity[i] != rocks[i]) {
      capacityLimit.set(i, capacity[i] - rocks[i])
    } else {
      maxBags += 1
    }
  }
  console.log(capacityLimit)
  capacityLimit.set("lv", capacityLimit.keys().next().value())
  console.log(capacityLimit)

  while(additionalRocks > 0) {
    for(let i = 0; i < capacityLimit.size - 2; i++) {
      if(capacityLimit.get(i) >= capacityLimit.get("lv")) {
        capacityLimit.set("lv", i)
      }
    }
    additionalRocks -= capacityLimit.get("lv")

  }
};

console.log(maximumBags([2,3,4,5], [1,2,4,4], 2))
console.log(maximumBags([10, 2,2], [2,2,0], 100))