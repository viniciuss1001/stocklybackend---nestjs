
import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoryService } from './category.service';

@Controller('categories')
//TODO: AUTHGUARD @UseGuards(AuthGuard)
export class CategoryController {
	constructor(private readonly categoriesService: CategoryService) {}

	@Post()
	create(@Body() createCategoryDto: CreateCategoryDto, @Req() req: any) {
		const companyId: req.user?.companyId,
		const userId: req.user?.id,

		return this.categoriesService.create(createCategoryDto, companyId, userId)

	}

}
