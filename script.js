let colors = ["blue", "orange", "white", "blue", "green", "orange"];
function IndianFlag(colors) {
  const required = new Set(["orange", "white", "green"]);
  let countMap = new Map();
  let left = 0, minLen = Infinity;

  for (let right = 0; right < colors.length; right++) {
    countMap.set(colors[right], (countMap.get(colors[right]) || 0) + 1);

    while (countMap.size === 3) {  // valid window
      minLen = Math.min(minLen, right - left + 1);

      // shrink window
      countMap.set(colors[left], countMap.get(colors[left]) - 1);
      if (countMap.get(colors[left]) === 0) {
        countMap.delete(colors[left]);
      }
      left++;
    }
  }

  return minLen === Infinity ? -1 : minLen;
}
console.log(IndianFlag(colors));