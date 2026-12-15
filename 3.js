let a = [4, 4, 5]
let total = 0;

for (let i = 0; i < a.length; i++) {
  if (a.includes(a[i] + 1)) total++;
}
console.log(total)


 a = [1, 2, 3];
total = 0;

for (let i = 0; i < a.length; i++) {
  if (a.includes(a[i] + 1)) total++;
}

console.log(total)

 a = [1, 1, 3, 3, 5, 5, 7, 7];
 total = 0;

for (let i = 0; i < a.length; i++) {
  if (a.includes(a[i] + 1)) total++;
}

console.log(total)

 a = [1, 3, 2, 3, 5, 0];
 total = 0;

for (let i = 0; i < a.length; i++) {
  if (a.includes(a[i] + 1)) total++;
}

console.log(total)