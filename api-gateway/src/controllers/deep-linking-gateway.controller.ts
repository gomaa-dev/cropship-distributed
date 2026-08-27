import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface DeepLinkingServiceClient {
  deepLinkingGetAndroidAssetLinks(data: any): Observable<any>;
  deepLinkingGetAppleAppSiteAssociation(data: any): Observable<any>;
}

@ApiTags('deep-linking')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('deep-linking')
export class DeepLinkingGatewayController implements OnModuleInit {
  private service: DeepLinkingServiceClient;

  constructor(@Inject('AUTH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<DeepLinkingServiceClient>('AuthService');
  }

  @Get('get-android-asset-links')
  @HttpCode(HttpStatus.OK)
  async getAndroidAssetLinks(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.deepLinkingGetAndroidAssetLinks({ ...query }));
  }

  @Get('get-apple-app-site-association')
  @HttpCode(HttpStatus.OK)
  async getAppleAppSiteAssociation(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.deepLinkingGetAppleAppSiteAssociation({ ...query }));
  }
}
