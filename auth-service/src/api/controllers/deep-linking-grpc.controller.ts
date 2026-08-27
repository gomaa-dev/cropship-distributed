import { Controller, Header } from '@nestjs/common';
import { Public } from '@shared/common/decorators/is-public.decorator';
import { GrpcMethod } from "@nestjs/microservices";

@Controller()
export class DeepLinkingGrpcController {
  
  @GrpcMethod('AuthService', 'DeepLinkingGetAndroidAssetLinks')
  @Header('Content-Type', 'application/json')
  getAndroidAssetLinks(data: any) {
    return [
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: {
          namespace: 'android_app',
          package_name: 'com.cropship.app',
          sha256_cert_fingerprints: [
            '92:33:F5:57:07:F2:96:11:7C:54:87:E8:AF:95:52:91:07:32:43:40:0D:39:1E:5E:FA:A3:A4:82:74:85:AC:65',
          ],
        },
      },
    ];
  }

  
  @GrpcMethod('AuthService', 'DeepLinkingGetAppleAppSiteAssociation')
  @Header('Content-Type', 'application/json')
  getAppleAppSiteAssociation(data: any) {
    return {
      applinks: {
        apps: [],
        details: [
          {
            appID: 'YOUR_TEAM_ID.com.cropship.app',
            paths: ['/invite', '/invite/*'],
          },
        ],
      },
    };
  }
}
