function solution(array, commands) {
    return commands.map(([start, end, at])=>{
        const arr = array.slice(start - 1, end);
        arr.sort((a,b)=>a-b);
        return arr[at-1];
    });;
}