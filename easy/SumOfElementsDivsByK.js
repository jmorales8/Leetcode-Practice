var sumDivisibleByK = function(nums, k) {
  let total = 0
  let startSequence = 0;
  for(let i = 0; i < nums.length; i++) {
    if(nums[i] !== nums[i+1]) {
      if(((i - startSequence) + 1) % k == 0) {
        total += ((i - startSequence) + 1 ) * nums[i]
      }
      startSequence = i + 1
    }
  }
  return total;
    //   const s = new Set(nums);
    // let count = 0;

    // for (let i of s) {
    //     let cnt = nums.filter(x => x === i).length;
    //     if (cnt % k === 0) count += i * cnt;
    // }

    // return count;
};


console.log(sumDivisibleByK([1,2,2,3,3,3,3,4], 2))
console.log(sumDivisibleByK([1,2,3,4,5], 2))
console.log(sumDivisibleByK([4,4,4,1,2,3], 3))