function fibonacciRecursive(n) {
    if(n<2){
        return n
    }

    return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

for(let i=0;i<2;i++){
    console.log(fibonacciRecursive(i))
}

console.log(fibonacciRecursive(6));


function fibonacciIterative(n){
    let n1=0,n2=1,nextTerm;
    for(let i=1;i<=n;i++){
        console.log(n1)
        nextTerm = n1+n2;
        n1=n2;
        n2=nextTerm;
    }
}
fibonacciIterative(6)
fibonacciIterative