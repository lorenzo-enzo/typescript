const members: string[] = ["Ratu", "Bimo", "Nadia", "Fikri", "Dina"];
const searchName: string = "Fikri";

let foundIndex: number = -1;

for (let i: number = 0; i < members.length; i++) {
    if (members[i] === searchName) {
        foundIndex = i;
        break;
    }
}

console.log(`Searching for: ${searchName}`);

if (foundIndex !== -1) {
    console.log(`Result : FOUND at index ${foundIndex}`);
} else {
    console.log(`Result : NOT FOUND`);
}
