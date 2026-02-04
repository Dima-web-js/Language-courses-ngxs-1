import { Selector } from '@ngxs/store';
import { AuthState } from './auth.state';
import { AuthState as AuthStateModel } from '../../interfaces/state-interfaces/auth-state.interface';

export class AuthSelectors {
  @Selector([AuthState])
  static accessToken(state: AuthStateModel): string | null {
    return state.accessToken;
  }

  @Selector([AuthState])
  static email(state: AuthStateModel): string | null {
    return state.email;
  }

  @Selector([AuthState])
  static role(state: AuthStateModel): string | null {
    return state.role;
  }

  @Selector([AuthState])
  static loading(state: AuthStateModel): boolean {
    return state.loading;
  }

  @Selector([AuthState])
  static error(state: AuthStateModel): string | null {
    return state.error;
  }

  @Selector([AuthState])
  static isAuthenticated(state: AuthStateModel): boolean {
    return !!state.accessToken;
  }
}
