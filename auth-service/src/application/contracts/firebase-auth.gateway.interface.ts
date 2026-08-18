import { FirebaseVerifiedUser } from '../../domain/types/firebase-user.type';

export abstract class IFirebaseAuthGateway {
  abstract verifyIdToken(idToken: string): Promise<FirebaseVerifiedUser>;
}

