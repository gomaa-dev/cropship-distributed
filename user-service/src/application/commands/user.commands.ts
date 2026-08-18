export class CreateUserCommand {
  constructor(
    public readonly email: string | null,
    public readonly passwordHash: string | null,
    public readonly name: string | null,
    public readonly phoneNumber: string | null,
    public readonly role: 'CUSTOMER' | 'ADMIN' | 'SUPPLIER' | 'DRIVER' | 'STAFF' | 'OPERATOR' | 'MANAGER',
    public readonly country?: 'EG' | 'SA' | 'AE'
  ) {}
}

export class FindUserByIdCommand {
  constructor(public readonly id: string) {}
}

export class UpdateUserProfileCommand {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly phoneNumber: string
  ) {}
}

export class ActivateUserCommand {
  constructor(public readonly id: string) {}
}

export class DeactivateUserCommand {
  constructor(
    public readonly id: string,
    public readonly reason: string
  ) {}
}

export class DeleteUserCommand {
  constructor(public readonly id: string) {}
}

export class RestoreDeletedUserCommand {
  constructor(public readonly id: string) {}
}

export class ForceLogoutUserCommand {
  constructor(public readonly id: string) {}
}

export class RegisterDeviceCommand {
  constructor(
    public readonly userId: string,
    public readonly deviceToken: string,
    public readonly platform: 'ANDROID' | 'IOS' | 'WEB',
    public readonly deviceId?: string | null,
    public readonly deviceName?: string | null
  ) {}
}

export class DeactivateDeviceCommand {
  constructor(
    public readonly userId: string,
    public readonly deviceToken: string
  ) {}
}

export class AdminUpdateUserCommand {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly phoneNumber: string,
    public readonly name: string,
    public readonly role: 'CUSTOMER' | 'ADMIN' | 'SUPPLIER' | 'DRIVER' | 'STAFF' | 'OPERATOR' | 'MANAGER',
    public readonly isActive: boolean
  ) {}
}

export class AdminResetUserPasswordCommand {
  constructor(
    public readonly id: string,
    public readonly newPasswordHash: string
  ) {}
}

export class AdminUnlockUserCommand {
  constructor(public readonly id: string) {}
}

export class AdminVerifyEmailCommand {
  constructor(public readonly id: string) {}
}

export class AdminVerifyPhoneCommand {
  constructor(public readonly id: string) {}
}

export class AdminDeleteUserCommand {
  constructor(public readonly id: string) {}
}

export class VerifyCredentialsCommand {
  constructor(
    public readonly email: string,
    public readonly passwordPlain: string
  ) {}
}
