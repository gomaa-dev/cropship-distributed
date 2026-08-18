import { Injectable } from '@nestjs/common';
import { IFirebaseAuthGateway } from '../contracts/firebase-auth.gateway.interface';
import { FirebaseVerifiedUser } from '../../domain/types/firebase-user.type';

@Injectable()
export class FirebaseVerifyTokenUseCase {
  constructor(private readonly firebaseGateway: IFirebaseAuthGateway) {}

  async execute(idToken: string): Promise<FirebaseVerifiedUser> {
    return await this.firebaseGateway.verifyIdToken(idToken);
  }
}
