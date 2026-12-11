const scores: number[] = [85, 95, 98, 92, 96];
let passedCount: number = 0;

for (let i: number = 0; i < scores.length; i++) {
    if (scores[i] >= 75) {
        passedCount++;
    }
}

console.log(`Scores : ${scores.join(", ")}`);
console.log(`Students Passed : ${passedCount} out of ${scores.length}`);
