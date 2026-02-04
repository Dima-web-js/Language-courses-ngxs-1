import { LoginFormData } from '../../interfaces/login-form.model';

export namespace AuthActions {
  export class InitFromStorage {
    static readonly type = '[Auth] Init From Storage';
  }

  export class Login {
    static readonly type = '[Auth] Login';
    constructor(public credentials: LoginFormData) {}
  }

  export class LoginSuccess {
    static readonly type = '[Auth] Login Success';
    constructor(
      public payload: { access_token: string; email: string; role: string }
    ) {}
  }

  export class LoginFailure {
    static readonly type = '[Auth] Login Failure';
    constructor(public error: string) {}
  }

  export class Logout {
    static readonly type = '[Auth] Logout';
  }

  export class ClearError {
    static readonly type = '[Auth] Clear Error';
  }
}
