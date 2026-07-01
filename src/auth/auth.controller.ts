//Auth controller
import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    // POST /auth/register → calls authService.register(dto)
    @Post('register')
    @HttpCode(201)
    async register(@Body() registerDto: RegisterDto) {
        const user = await this.authService.register(registerDto);
        return user;
    }


    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        const result = await this.authService.login(loginDto.email, loginDto.password);
        return result;
    }

}
