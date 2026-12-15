let arr = [4, 1, 3, 10, 8];
let minIndex = 0;
let maxIndex = 0;

for (let i = 1; i < arr.length; i++) {
  if (arr[i] < arr[minIndex]) {
    minIndex = i;
  }
  if (arr[i] > arr[maxIndex]) {
    maxIndex = i;
  }
}

let temp = arr[minIndex];
arr[minIndex] = arr[maxIndex];
arr[maxIndex] = temp;

console.log(arr.join(" "))

