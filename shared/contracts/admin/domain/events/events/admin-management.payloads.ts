export type AdminForcedUserLogoutPayload = {
  adminId: string;
  targetUserId: string;
  reason: string;
};

export type AdminRequestedUserPasswordResetPayload = {
  adminId: string;
  targetUserId: string;
};

export type AdminRequestedUserSuspensionPayload = {
  adminId: string;
  targetUserId: string;
  reason?: string;
};

export type AdminRequestedUserReactivationPayload = {
  adminId: string;
  targetUserId: string;
};

export type AdminCreatedPayload = {
  displayName: string;
  role: string;
  createdBy: string;
};

export type AdminDeactivatedPayload = {
  targetId: string;
  reason: string;
  deactivatedBy: string;
};

export type AdminReactivatedPayload = {
  targetId: string;
  reactivatedBy: string;
};
