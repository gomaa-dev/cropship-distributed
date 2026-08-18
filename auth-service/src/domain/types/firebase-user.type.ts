export interface FirebaseVerifiedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  name?: string;
  picture?: string;
  providerId: string; // The primary provider (e.g., 'google.com', 'facebook.com')
  allProviders: string[]; // List of all providers linked to this Firebase account
}
