import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';

class LoginDto {
    email: string;
    password: string;
}

@Controller('api/auth')
export class AuthController {
    constructor(private auth: AuthService) { }

    @Post('login')
    @HttpCode(200)
    login(@Body() body: LoginDto) {
        return this.auth.login(body.email, body.password);
    }
}