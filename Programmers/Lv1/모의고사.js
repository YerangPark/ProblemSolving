function solution(answers) {
    const a = [1, 2, 3, 4, 5];
    const b = [2, 1, 2, 3, 2, 4, 2, 5];
    const c = [3, 3, 1, 1, 2, 2, 4, 4, 5, 5];
    const score = [0, 0, 0];
    answers.forEach((n, idx) => {
       if (n === a[idx % a.length]) score[0]++;
       if (n === b[idx % b.length]) score[1]++;
       if (n === c[idx % c.length]) score[2]++;
    });
    const max = Math.max(...score);
    return [1, 2, 3].filter((n)=>score[n-1] === max);
}