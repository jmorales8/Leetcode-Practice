var maximumBags = function(capacity, rocks, additionalRocks) {
  const capacityLimit = [];
  let maxBags = 0
  for(let i = 0; i < capacity.length; i++) {
    if(capacity[i] != rocks[i]) {
      capacityLimit.push(capacity[i] - rocks[i])
    } else {
      maxBags += 1
    }
  }
  console.log(capacityLimit)
  capacityLimit.sort((a,b) => a - b)
  console.log(capacityLimit)

  for(let i = 0; i < capacityLimit.length; i++) {
    if(additionalRocks - capacityLimit[i] < 0) break;
    additionalRocks -= capacityLimit[i];
    maxBags += 1
  }
  return maxBags
};

console.log(maximumBags([2,3,4,5], [1,2,4,4], 2))
console.log(maximumBags([10, 2,2], [2,2,0], 100))