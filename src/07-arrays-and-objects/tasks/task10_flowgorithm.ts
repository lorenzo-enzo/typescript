const matrix: number[][] =  [[95, 92, 95]];

for (let i: number = 0; i < matrix.length; i++) {
    let total: number = 0;
    for (let j: number = 0; j < matrix[i].length; j++) {
        total += matrix[i][j];
    }
    const average: number = total / matrix[i].length;
    console.log(`Student ${i + 1} : ${matrix[i].join(", ")} -> Total: ${total}, Average: ${average.toFixed(2)}`);
}

