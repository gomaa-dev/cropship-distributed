export abstract class IAkedlyService {
  abstract getChallenge(): Promise<any>;
  abstract sendOtp(
    phoneNumber: string,
    powSolution: any,
    turnstileToken: string,
    userIp?: string,
  ): Promise<any>;
  abstract verifyOtp(transactionReqID: string, otp: string): Promise<boolean>;
}

