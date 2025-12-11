// Tạo interface IUser với name, email, isAdmin.
interface IUser{
    name: string;
    email: string;
    isAdmin: boolean;
}

// Tạo class User

class User implements IUser {
    constructor(public name: string, public email: string, public isAdmin: boolean) {}
    getInfo(): string {
        return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
    }
}
const user1 = new User("Alice", "alice@example.com", true);
console.log(user1.getInfo());

const user2 = new User("Bob", "bob@example.com", false);
console.log(user2.getInfo());

//Tạo class AdminUser kế thừa User, thêm method deleteUser(user: User).
class AdminUser extends User {
    constructor (name: string, email: string, isAdmin: boolean = true)
    {super(name, email, true);}

    deleteUser(user: User): string {
        return `Admin ${this.name} deleted user ${user.name}`;
    }   
}

let users: User[] = [ new User("Alice", "alice@example.com", false),
    new User("Bob", "bob@example.com", false), 
    new AdminUser ("Bob1", "bob1@example.com", true) ];

for (let u of users){
    console.log(u.getInfo());
}