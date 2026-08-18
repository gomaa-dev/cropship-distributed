export interface ForgotPasswordCommand {
  readonly phoneNumber: string;
  readonly powSolution: any;
  readonly turnstileToken?: string;
}

