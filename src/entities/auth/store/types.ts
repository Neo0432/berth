export interface AuthState {
  registrationEmail: string | null;
  resendAvailableAt: number | undefined;
  isAuthorized: boolean;
}
