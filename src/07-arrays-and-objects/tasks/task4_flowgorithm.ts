const products: string[] = ["Notebook", "Pen", "Eraser", "Ruler", "Pencil"];
const prices: number[] = [10000, 5000, 2000, 15000, 3000];

let minIndex: number = 0;

for (let i: number = 0; i < prices.length; i++) {
    console.log(`${products[i]} : Rp${prices[i]}`);
    if (prices[i] < prices[minIndex]) {
        minIndex = i;
    }
}

console.log(`Cheapest Item : ${products[minIndex]} (Rp${prices[minIndex]})`);
