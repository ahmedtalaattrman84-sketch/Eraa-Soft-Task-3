let arr = [20, 1, 9, 4]

let minSum = 100

for (let i = 0; i < arr.length; i++)
{
    for (let j = i + 1; j < arr.length; j++) {
        let sum = arr[i] + arr[j] + (j - i)

        if (sum < minSum) {
            minSum = sum;
        }
    }
}

console.log(minSum)
