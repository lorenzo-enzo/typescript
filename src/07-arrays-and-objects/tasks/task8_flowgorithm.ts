const scores: number[] = [98, 95, 90, 97, 93];

console.log(`Original Scores : ${scores.join(", ")}`);

for (let i: number = 0; i < scores.length - 1; i++) {
    for (let j: number = 0; j < scores.length - 1 - i; j++) {
        if (scores[j] > scores[j + 1]) {
            const temp: number = scores[j];
            scores[j] = scores[j + 1];
            scores[j + 1] = temp;
        }
    }
}

console.log(`Sorted Scores   : ${scores.join(", ")}`);
