//khai báo biến
let username: string = "Alice";
let age: number = 30;
let isActive: boolean = true;
let roles: string[] = ["admin", "user"];
let user:{name: string; email: string, Active:boolean} = {name: "Jane", email: "jane@example.com", Active: false};


/* hàm lấy thông tin user theo format
User: <name> (email: <email>), Roles: <roles[]>, Active: <isActive>
*/

function printUserInfo (user: {name: string, email: string, Active: boolean}): void {
    console.log(`name: ${user.name}`);
    console.log (`email: ${user.email}`);
    console.log(`Active: ${user.Active}`);
};

// in Userinfo
printUserInfo (user);


// Viết function check age >= 18 thì in “Adult”, ngược lại in “Under 18”.

function checkAge (age:number): void{
    if (age >=18) return console.log("Adult");
    else return console.log("Under 18");
}

// gọi hàm checkAge
checkAge(20);
checkAge(15);
checkAge(18);
