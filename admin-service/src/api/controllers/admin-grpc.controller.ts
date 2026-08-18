// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AdminGrpcController {
  @GrpcMethod('AdminService', 'CreateAdmin')
  createAdmin(data: any) {}

  @GrpcMethod('AdminService', 'GetAdmin')
  getAdmin(data: any) {}
}
