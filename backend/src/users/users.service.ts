import { Injectable } from '@nestjs/common';

export type User = {
    userId: number,
    username:string,
    password:string
}

const user:User[] = [
    {
        userId: 1,
        username: "nkb",
        password:"1234"
    },
]

@Injectable()
export class UsersService {
    async findUserByName(username:string): Promise<User | undefined>{
        return user.find((user)=> user.username === username);
    }
}
