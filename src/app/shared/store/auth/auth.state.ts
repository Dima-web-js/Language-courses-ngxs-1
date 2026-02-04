import { Injectable } from '@angular/core';
import { Action, State, StateContext, StateToken } from '@ngxs/store';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { AuthState as AuthStateModel } from '../../interfaces/state-interfaces/auth-state.interface';
import { AuthActions } from './auth.actions';

const AUTH_STATE_TOKEN = new StateToken<AuthStateModel>('auth');

@State<AuthStateModel>({
  name: AUTH_STATE_TOKEN,
  defaults: {
    accessToken: null,
    email: null,
    role: null,
    loading: false,
    error: null,
  },
})
@Injectable()
export class AuthState {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  @Action(AuthActions.InitFromStorage)
  initFromStorage(ctx: StateContext<AuthStateModel>) {
    const token = this.authService.getAccessToken();
    const email = this.authService.getEmail();
    const role = this.authService.getRole();

    if (token) {
      ctx.patchState({
        accessToken: token,
        email,
        role,
      });
    }
  }

  @Action(AuthActions.Login)
  login(ctx: StateContext<AuthStateModel>, action: AuthActions.Login) {
    ctx.patchState({ loading: true, error: null });

    return this.authService.login(action.credentials).pipe(
      tap((response) => {
        ctx.dispatch(
          new AuthActions.LoginSuccess({
            access_token: response.access_token,
            email: response.email,
            role: response.role,
          })
        );
      }),
      catchError((error) => {
        ctx.dispatch(
          new AuthActions.LoginFailure(error.message || 'Ошибка входа')
        );
        throw error;
      })
    );
  }

  @Action(AuthActions.LoginSuccess)
  loginSuccess(
    ctx: StateContext<AuthStateModel>,
    action: AuthActions.LoginSuccess
  ) {
    ctx.patchState({
      accessToken: action.payload.access_token,
      email: action.payload.email,
      role: action.payload.role,
      loading: false,
      error: null,
    });
    this.router.navigate(['/platform']);
  }

  @Action(AuthActions.LoginFailure)
  loginFailure(
    ctx: StateContext<AuthStateModel>,
    action: AuthActions.LoginFailure
  ) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(AuthActions.Logout)
  logout(ctx: StateContext<AuthStateModel>) {
    this.authService.logout();
    ctx.setState({
      accessToken: null,
      email: null,
      role: null,
      loading: false,
      error: null,
    });
  }

  @Action(AuthActions.ClearError)
  clearError(ctx: StateContext<AuthStateModel>) {
    ctx.patchState({ error: null });
  }
}
