import { Controller, Post, Get, Put, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('admin')
export class AdminController implements OnModuleInit {
  private adminService: any;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.adminService = this.client.getService<any>('AdminService');
  }

  @Post('manage')
  manageAdmin(@Body() body: any): Observable<any> {
    return this.adminService.manageAdmin(body);
  }

  @Post('cases')
  createCase(@Body() body: any): Observable<any> {
    return this.adminService.createCase(body);
  }

  @Put('cases/:id/assign')
  assignCase(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.assignCase({ caseId: id, ...body });
  }

  @Put('cases/:id/escalate')
  escalateCase(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.escalateCase({ caseId: id, ...body });
  }

  @Put('cases/:id/resolve')
  resolveCase(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.resolveCase({ caseId: id, ...body });
  }

  @Put('cases/:id/status')
  transitionCaseStatus(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.transitionCaseStatus({ caseId: id, ...body });
  }

  @Post('cases/:id/comments')
  addCaseComment(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.addCaseComment({ caseId: id, ...body });
  }

  @Post('departments')
  createDepartment(@Body() body: any): Observable<any> {
    return this.adminService.createDepartment(body);
  }

  @Put('departments/:id')
  updateDepartment(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.updateDepartment({ departmentId: id, ...body });
  }

  @Post('actions')
  recordAction(@Body() body: any): Observable<any> {
    return this.adminService.recordAction(body);
  }

  @Post('config')
  createConfig(@Body() body: any): Observable<any> {
    return this.adminService.createConfig(body);
  }

  @Put('config/:id')
  updateConfig(@Param('id') id: string, @Body() body: any): Observable<any> {
    return this.adminService.updateConfig({ configId: id, ...body });
  }

  @Put('config/:id/deactivate')
  deactivateConfig(@Param('id') id: string): Observable<any> {
    return this.adminService.deactivateConfig({ configId: id });
  }

  @Get('config/:key')
  getPublicConfig(@Param('key') key: string): Observable<any> {
    return this.adminService.getPublicConfig({ key });
  }

  @Get('legal/:type')
  getLegalDocument(@Param('type') type: string): Observable<any> {
    return this.adminService.getLegalDocument({ type });
  }
}
