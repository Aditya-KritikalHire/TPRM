export class RegisterDto {
  email: string;
  password: string;
  name: string;
  role: 'ADMIN' | 'RISK_OWNER' | 'VENDOR' | 'VIEWER';
}
