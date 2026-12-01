function solution(citations) {
    let answer = 0;
    const sum = citations.reduce((sum, n) => sum + n, 0);
    const n = citations.length;
    let h = 0;
    citations.sort((a, b) => a - b);
    const max = citations[n-1];
    while(h <= max) {
        const higher = citations.filter((cit)=> cit >= h).length;
        const lower = citations.filter((cit)=> cit <= h).length;
        if (higher >= h && lower <= h) answer = h;
        h++;
    }
    return answer;
}