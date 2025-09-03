import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

@Injectable()
export class RolesGuard implements CanActivate {
	constructor(private reflector: Reflector) { }

	canActivate(context: ExecutionContext): Boolean {
		const requireRoles = this.reflector.get<string[]>(
			"roles",
			context.getHandler()
		)

		if (!requireRoles) return true;

		const { user } = context.switchToHttp().getRequest()

		if (!requireRoles.includes(user.office)) {
			throw new ForbiddenException("danied access")
		}

		return true
	}

	
}