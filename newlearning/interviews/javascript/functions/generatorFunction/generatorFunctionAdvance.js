function* infiniteCounter(){
    let count = 1;
    while(true){
        yield count++
    }
}
const counter = infiniteCounter();

console.log(counter.next());
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());

console.log(counter.next());
console.log(counter.next());