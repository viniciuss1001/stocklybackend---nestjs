import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import bcrypt from "bcryptjs";
import { PrismaService } from "src/prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class AuthService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly jwtService: JwtService,
	) { }

	// register user
	async register(dto: CreateUserDto) {
		const { email, password, office, companyId, ...rest } = dto

		if (!email || !password || !companyId) {
			throw new BadRequestException("Email, password, or company is empty")
		}

		const existingUser = await this.prisma.user.findUnique({
			where: { email }
		})
		if (existingUser) {
			throw new BadRequestException("existing user")
		}

		const company = await this.prisma.company.findUnique({
			where: {
				id: companyId
			}
		})

		if (!company) {
			throw new NotFoundException("company not found")
		}

		const hashedPassword = await bcrypt.hash(password, 6)

		await this.prisma.user.create({
			data: {
				...rest,
				email,
				password: hashedPassword,
				office: office === "ADMIN" ? "ADMIN" : "GESTOR",
				companyId,
			},
		})

		return {message: "user created successfully"}
	}

	// user validate
	async validateUser(email: string, password: string) {
		const user = await this.prisma.user.findUnique({
			where: { email }
		})

		if (!user) throw new UnauthorizedException("invalid credentials")

		const valid = await bcrypt.compare(password, user.password)

		if (!valid) throw new UnauthorizedException("incorrect password")

		// update the last login
		await this.prisma.user.update({
			where: {
				id: user.id
			},
			data: {
				lastLogin: new Date()
			}
		})

		return user
	}

	// jwt login
	async login(dto: LoginDto) {
		const user = await this.validateUser(dto.email, dto.password)

		const payload = {
			sub: user.id,
			email: user.email,
			companyId: user.companyId,
			office: user.office
		}

		const token = await this.jwtService.signAsync(payload)

		return {
			access_token: token,
			user: {
				id: user.id,
				name: user.name,
				email: user.name,
				office: user.office,
				companyId: user.companyId
			}
		}

	}

}