import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateUserDto {
	@IsNotEmpty()
	@IsString()
	name: string

	@IsEmail()
	email: string

	@IsNotEmpty()
	@IsString()
	@MinLength(6)
	password: string

	@IsOptional()
	@IsString()
	office?: "ADMIN" | "GESTOR"

	@IsOptional()
	phone?: string

	@IsOptional()
	department?: string

	@IsOptional()
	description?: string

	@IsNotEmpty()
	companyId: string
}