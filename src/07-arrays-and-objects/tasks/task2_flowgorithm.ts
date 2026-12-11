const temps: number[] = [25, 28, 30, 27, 29];
let total: number = 0;

for (let i: number = 0; i < temps.length; i++) {
    console.log(`Day ${i + 1} : ${temps[i]} C`);
    total += temps[i];
}

const average: number = total / temps.length;

console.log(`Total Temperature : ${total} C`);
console.log(`Average Temperature : ${average.toFixed(2)} C`);
