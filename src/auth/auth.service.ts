import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async register(user: RegisterDto) {

        const existingUser = await this.usersService.findByEmail(user.email);

        if (existingUser) {
            throw new ConflictException('User already exists');
        }

        //Hash the password with bcrypt.hash(password, saltRounds) — never store plaintext

        const hashedPassword = await bcrypt.hash(user.password, 10);

        //Call usersService.create() with the hashed password

        const newUser = await this.usersService.create({ ...user, password: hashedPassword });

        //Return the created user (minus the password — never send password hash back to client)

        const { password: _password, ...userWithoutPassword } = newUser;
        return userWithoutPassword;

    }

    async login(email: string, password: string) {
        //Find user by email → if not found, throw UnauthorizedException
        const user = await this.usersService.findByEmail(email);
        if (!user) throw new UnauthorizedException("Invalid email or password");

        //Compare submitted password against stored hash with bcrypt.compare()

        const isValidPassword = await bcrypt.compare(password, user.password);

        //If mismatch, throw UnauthorizedException (same error as "not found" — don't leak which one failed, that's a security detail: never reveal whether it was the email or password that was wrong)

        if (!isValidPassword) throw new UnauthorizedException("Invalid email or password");

        //If match, sign a JWT with jwtService.sign({ sub: user.id, email: user.email }) and return { access_token }

        const token = this.jwtService.sign({ sub: user.id, email: user.email, name: user.name });
        return { access_token: token };

    }


}
