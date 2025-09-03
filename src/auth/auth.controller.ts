import { Body, Controller, HttpCode, Post, Res } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { CreateUserDto } from "./dto/create-user.dto";
import { Response } from "express";

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	// post /auth/login
	@Post('login')
	async login(@Body() dto:LoginDto){
		return this.authService.login(dto)
	}

	// post /auth/register
	@Post('register')
	async register(@Body() dto: CreateUserDto){
		return this.authService.register(dto)
	}

	// post /login/logout
	@Post('logout')
	@HttpCode(200)
	logout(@Res() res:Response){
		res.clearCookie("token", {path: '/'})
		return res.json({message: "logout realizado com sucesso"})
	}
}