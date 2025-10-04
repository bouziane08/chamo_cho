import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ProductTagsService } from './product-tags.service';
import { CreateProductTagDto } from './dto/create-product-tag.dto';
import { UpdateProductTagDto } from './dto/update-product-tag.dto';

@Controller('product-tags')
export class ProductTagsController {
  constructor(private readonly service: ProductTagsService) {}

  @Post()
  create(@Body() dto: CreateProductTagDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':productId/:tagId')
  findOne(
    @Param('productId') productId: string,
    @Param('tagId') tagId: string,
  ) {
    return this.service.findOne(productId, tagId);
  }

  @Patch(':productId/:tagId')
  update(
    @Param('productId') productId: string,
    @Param('tagId') tagId: string,
    @Body() dto: UpdateProductTagDto,
  ) {
    return this.service.update(productId, tagId, dto);
  }

  @Delete(':productId/:tagId')
  remove(@Param('productId') productId: string, @Param('tagId') tagId: string) {
    return this.service.remove(productId, tagId);
  }
}
