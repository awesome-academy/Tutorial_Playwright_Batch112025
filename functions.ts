// Viết function sum(a: number, b: number) → trả về tổng.

function add(a:number, b:number):void {
    console.log("Sum: ", a + b);}


// Viết arrow function multiply = (a: number, b: number) → trả về tích.

function multiply(a:number, b:number):void {
    console.log("Multiply: ", a * b);
} 

// Viết function greet(name: string, role: string = "Guest") → in "Hello <name>, your role is <role>".
function greet(name:string, role:string = "Guest"):void {
    console.log(`Hello ${name}, your role is ${role}`);
}

// Viết async function delayPrint(msg: string, time: number) → in message sau time ms.

async function delayPrint(msg:string, time:number):Promise<void> {
    await new Promise<void>((resolve) => setTimeout(resolve, time));
    console.log(msg);
}


add(5, 10);
add(20, 30);

multiply(4, 5);
multiply(7, 6);

greet("Alice", "Admin");
greet("Bob");

delayPrint("This message is delayed by 2000ms", 2000);
delayPrint("This message is delayed by 1000ms", 1000);