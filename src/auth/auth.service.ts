import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async register(user: any) {

        const existingUser = await this.usersService.findByEmail(user.email);

        if (existingUser) {
            throw new ConflictException('User already exists');
        }

        //Hash the password with bcrypt.hash(password, saltRounds) — never store plaintext

        const hashedPassword = await bcrypt.hash(user.password, 10);

        //Call usersService.create() with the hashed password

        const newUser = await this.usersService.create({ ...user, password: hashedPassword });

        //Return the created user (minus the password — never send password hash back to client)

        const { password, ...userWithoutPassword } = newUser;
        return userWithoutPassword;

    }


}
