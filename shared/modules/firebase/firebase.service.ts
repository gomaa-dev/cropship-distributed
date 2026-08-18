import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';


@Injectable()
export class FirebaseService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseService.name);
  private firebaseApp: admin.app.App;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const projectId = this.configService.get<string>('firebase.projectId');
    const clientEmail = this.configService.get<string>('firebase.clientEmail');
    const privateKey = this.configService.get<string>('firebase.privateKey')?.replace(/\\n/g, '\n');

    if (!projectId || !clientEmail || !privateKey) {
      this.logger.warn({ projectId, clientEmail, hasPrivateKey: !!privateKey }, 'Firebase configuration is missing. Some features may not work.');
      return;
    }

    this.logger.log({
      projectId,
      clientEmail,
      privateKeyLength: privateKey.length,
      privateKeyFirstChars: privateKey.substring(0, 40),
    }, '[FirebaseService] Initializing Firebase Admin SDK');

    try {
      this.firebaseApp = admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
      this.logger.log('Firebase Admin SDK initialized successfully');
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 'app/duplicate-app') {
        this.firebaseApp = admin.app();
      } else {
        this.logger.error(
          {
            err: error instanceof Error ? error : new Error(String(error)),
          },
          'Failed to initialize Firebase Admin SDK',
        );
      }
    }
  }

  getApp(): admin.app.App {
    return this.firebaseApp;
  }

  getMessaging(): admin.messaging.Messaging {
    return admin.messaging(this.firebaseApp);
  }

  getAuth(): admin.auth.Auth {
    return admin.auth(this.firebaseApp);
  }
}
