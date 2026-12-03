function isPrime(n) {
    if (n < 2) return false;
    for (let i=2; i * i <= n; i++){
        if (n%i === 0) return false;
    }
    return true;
}

function solution(numbers) {
    const arr = numbers.split('');
    let used = Array(arr.length).fill(false);
    const results = new Set();
    
    function dfs(cur) {
        if (cur.length > 0) results.add(Number(cur));
        for (let i=0; i<arr.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            dfs(cur+arr[i]);
            used[i] = false;
        }
    }

    dfs('');
    return [...results].filter(n=>isPrime(n)).length;
}