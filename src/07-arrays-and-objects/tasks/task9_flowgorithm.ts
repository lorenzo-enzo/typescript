const staff: string[] = ["Rangga", "Kirana", "Bagas", "Amel"];
const sales: number[] = [1500000, 2000000, 1200000, 1800000];

let maxIndex: number = 0;
let minIndex: number = 0;

for (let i: number = 0; i < sales.length; i++) {
    console.log(`${staff[i]} : Rp${sales[i].toLocaleString("en-US")}`);
    if (sales[i] > sales[maxIndex]) {
        maxIndex = i;
    }
    if (sales[i] < sales[minIndex]) {
        minIndex = i;
    }
}

console.log(`Top Performer    : ${staff[maxIndex]} (Rp${sales[maxIndex].toLocaleString("en-US")})`);
console.log(`Lowest Performer : ${staff[minIndex]} (Rp${sales[minIndex].toLocaleString("en-US")})`);
