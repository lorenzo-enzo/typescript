const scores: number[] = [85, 92, 78, 96, 88];
let highest: number = scores[0];

for (let i: number = 1; i < scores.length; i++) {
    if (scores[i] > highest) {
        highest = scores[i];
    }
}

console.log(`Scores : ${scores.join(", ")}`);
console.log(`Highest Score : ${highest}`);
