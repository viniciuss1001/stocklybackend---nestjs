import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
	constructor() {
		super({
			jwtFromRequest: ExtractJwt.fromExtractors([
				(req: Request) => {
					// Busca o token nos cookies
					return req?.cookies?.token || null;
				},
			]),
			ignoreExpiration: false,
			secretOrKey: process.env.JWT_SECRET!,
		});
	}

	 validate(payload: any) {
		if (!payload) {
			throw new UnauthorizedException('Token inválido ou ausente');
		}

		// injeta no request.user
		return payload;
	}
}
