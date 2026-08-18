import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('products')
export class ProductController implements OnModuleInit {
  private productService: any;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.productService = this.client.getService<any>('ProductService');
  }

  @Post()
  createProduct(@Body() body: any): Observable<any> {
    return this.productService.createProduct(body);
  }

  @Get(':id')
  findProductById(@Param('id') id: string): Observable<any> {
    return this.productService.findProductById({ id });
  }

  @Put()
  updateProduct(@Body() body: any): Observable<any> {
    return this.productService.updateProduct(body);
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string): Observable<any> {
    return this.productService.deleteProduct({ id });
  }

  @Post('discount')
  setProductDiscount(@Body() body: any): Observable<any> {
    return this.productService.setProductDiscount(body);
  }

  @Delete(':id/discount')
  removeProductDiscount(@Param('id') id: string): Observable<any> {
    return this.productService.removeProductDiscount({ id });
  }

  @Post('stock/reserve')
  reserveStock(@Body() body: any): Observable<any> {
    return this.productService.reserveStock(body);
  }

  @Post('stock/release')
  releaseStock(@Body() body: any): Observable<any> {
    return this.productService.releaseStock(body);
  }

  // Category operations
  @Post('categories')
  createCategory(@Body() body: any): Observable<any> {
    return this.productService.createCategory(body);
  }

  @Put('categories')
  updateCategory(@Body() body: any): Observable<any> {
    return this.productService.updateCategory(body);
  }

  @Delete('categories/:id')
  deleteCategory(@Param('id') id: string): Observable<any> {
    return this.productService.deleteCategory({ id });
  }

  @Get('categories/all')
  listCategories(): Observable<any> {
    return this.productService.listCategories({});
  }

  // Review operations
  @Post('reviews')
  addReview(@Body() body: any): Observable<any> {
    return this.productService.addReview(body);
  }

  @Put('reviews')
  updateReview(@Body() body: any): Observable<any> {
    return this.productService.updateReview(body);
  }

  @Delete('reviews')
  removeReview(@Body() body: any): Observable<any> {
    return this.productService.removeReview(body);
  }
}
