//Auth controller
import { Controller, Post, Body, HttpCode, UseGuards, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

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

    // Add this to your AuthController
    @Get('profile')
    @UseGuards(JwtAuthGuard)  // This protects the route
    async getProfile(@Req() req) {
        return req.user;  // Returns the user data from the JWT
    }

}
