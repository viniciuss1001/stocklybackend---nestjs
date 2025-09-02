import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';


@Injectable()
export class CategoryService {
	constructor(private prisma: PrismaService) { }

	async create(createCategoryDto: CreateCategoryDto, companyId: string, userId: string) {
		if (!companyId) {
			throw new BadRequestException("Company is not defined.")
		}

		try {
			const category = await this.prisma.category.create({
				data: {
					name: createCategoryDto.name,
				}
			})

			// TODO: add log action

			return category;
		} catch (error) {
			console.log(error);
			throw new InternalServerErrorException("Error to create category.")
		}

	}

	async findAll(companyId: string) {
		if (!companyId) {
			throw new BadRequestException("Company is not defined.")
		}

		try {
			return await this.prisma.category.findMany({
				where: {companyId},
				orderBy: {name: "desc"},
				select: {id: true, name: true}
			})
		} catch (error) {
			console.log(error);
			throw new InternalServerErrorException("Error to find categories")
		}
	}

}
