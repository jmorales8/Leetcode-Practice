var maximumUnits = function(boxTypes, truckSize) {
  let total = 0
  boxTypes.sort((a, b) => b[1] - a[1])
  for(let i = 0; i < boxTypes.length; i++) {
    if(truckSize != 0) {
      if(truckSize > boxTypes[i][0]) {
        total += boxTypes[i][1] * boxTypes[i][0]
        truckSize -= boxTypes[i][0]
      } else {
        total += boxTypes[i][1] * truckSize
        break;
      }
    }
  }
  return total

};

console.log(maximumUnits([[1,3],[2,2],[3,1]], 4))
console.log(maximumUnits([[5,10],[2,5],[4,7],[3,9]], 10))
