// Lab 2 - Utility Functions

// 1. Capitalize Words
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// 2. Merge Sorted Arrays
function mergeSortedArrays(arr1, arr2) {
  let merged = [];
  let i = 0,
    j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

// 3. Sum of Squares
function sumOfSquares(arr) {
  return arr.reduce((sum, num) => sum + num * num, 0);
}

// 4. Filter Array
function filterArray(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

// 5. Map Array
function mapArray(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}

// 6. Reduce Array
function reduceArray(arr, callback, initialValue) {
  let accumulator = initialValue;
  for (let i = 0; i < arr.length; i++) {
    accumulator = callback(accumulator, arr[i]);
  }
  return accumulator;
}

// 7. ForEach Array
function forEachArray(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  }
}

// 8. Find Max
function findMax(arr) {
  return Math.max(...arr);
}

// 9. Merge Objects
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// 10. Invert Object
function invertObject(obj) {
  const result = {};
  for (let key in obj) {
    result[obj[key]] = key;
  }
  return result;
}

// 11. Omit Keys
function omitKeys(obj, keysToOmit) {
  const result = {};
  for (let key in obj) {
    if (!keysToOmit.includes(key)) {
      result[key] = obj[key];
    }
  }
  return result;
}

// 12. Pick Keys
function pickKeys(obj, keysToPick) {
  const result = {};
  for (let key of keysToPick) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }
  return result;
}

// 13. Reverse Array
function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

// 14. Count Occurrences
function countOccurrences(arr, value) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) count++;
  }
  return count;
}

// TEST CASES (OUTPUT)

console.log("Capitalize Words:");
console.log(capitalizeWords("hello world from javascript"));

console.log("\nMerge Sorted Arrays:");
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));

console.log("\nSum Of Squares:");
console.log(sumOfSquares([1, 2, 3]));

console.log("\nFilter Array (Even Numbers):");
console.log(filterArray([1, 2, 3, 4, 5], (n) => n % 2 === 0));

console.log("\nMap Array (Double Values):");
console.log(mapArray([1, 2, 3], (n) => n * 2));

console.log("\nReduce Array (Sum):");
console.log(reduceArray([1, 2, 3, 4], (acc, n) => acc + n, 0));

console.log("\nForEach Array:");
forEachArray([1, 2, 3], (n) => console.log(n));

console.log("\nFind Max:");
console.log(findMax([10, 5, 20, 3]));

console.log("\nMerge Objects:");
console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));

console.log("\nInvert Object:");
console.log(invertObject({ a: 1, b: 2 }));

console.log("\nOmit Keys:");
console.log(omitKeys({ a: 1, b: 2, c: 3 }, ["b"]));

console.log("\nPick Keys:");
console.log(pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c"]));

console.log("\nReverse Array:");
console.log(reverseArray([1, 2, 3, 4]));

console.log("\nCount Occurrences:");
console.log(countOccurrences([1, 2, 2, 3, 2], 2));
