// Viết class Counter

class Counter {
    constructor(public count: number = 0) {}
    increment(): void {
        this.count ++;
        console.log(`Count is now: ${this.count}`);
    }
    reset(): void {
        this.count = 0;
        console.log("Counter reset");
    }
}

// Tạo 1 instance counter

const counter = new Counter(10);
for (let i=0; i<5; i++){
    counter.increment();}
counter.reset();