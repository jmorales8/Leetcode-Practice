var sumDivisibleByK = function(nums, k) {
  let total = 0
  let startSequence = 0;
  for(let i = 0; i < nums.length; i++) {
    if(nums[i] !== nums[i+1]) {
      if(((i - startSequence) + 1) / k) {
      }
      console.log(startSequence, i, (i - startSequence ) + 1, ((i - startSequence)) / k)
      startSequence = i + 1
    
    }
  }
  return total;
};


console.log(sumDivisibleByK([1,2,2,3,3,3,3,4], 2))
console.log(sumDivisibleByK([1,2,3,4,5], 2))
console.log(sumDivisibleByK([4,4,4,1,2,3], 3))