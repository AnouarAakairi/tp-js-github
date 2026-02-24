let notes = [12, 8, 15, 10, 7];

function moyenne(notes) {
    let sum = 0;
    for (let i = 0; i < notes.length; i++) {
        sum += notes[i];
    }
    return sum / notes.length;
}

function meilleurenote(notes) {
    let max = notes[0];
    for (let i = 1; i < notes.length; i++) {
        if (notes[i] > max) {
            max = notes[i];
        }
    }
    return max;
}

function notes10etplus(notes) {
    let count = 0;
    for (let i = 0; i < notes.length; i++) {
        if (notes[i] >= 10) {
            count++;
        }
    }
    return count;
}