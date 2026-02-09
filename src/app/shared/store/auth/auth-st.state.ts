import { inject, Injectable } from "@angular/core";
import { Action, State, StateContext, StateToken, Store } from "@ngxs/store";
import { AuthService } from "../../services/auth.service";
import { Router } from "@angular/router";
import { AuthActions } from "./auth-st.actions";
import { AuthState } from "../../interfaces/state-interfaces/auth-state.interface";
import { catchError, EMPTY, tap } from "rxjs";
import { AuthLoginResponse } from "../../interfaces/login-form.model";

const AUTH_STATE_TOKEN = new StateToken<AuthState>('auth');

@State<AuthState>({
  name: AUTH_STATE_TOKEN,
  defaults: {
    accessToken: null,
    email: null,
    role: null,
    loading: false,
    error: null,
  }
})

@Injectable()
export class AuthStState {
  private store = inject(Store);
  private authService = inject(AuthService);
  private router = inject(Router);

  @Action(AuthActions.InitFromStorage)
  initFromStorage(ctx: StateContext<AuthState>) {
    const token = this.authService.getAccessToken();
    const email = this.authService.getEmail();
    const role = localStorage.getItem('role');
    if (token) {
      ctx.patchState({
        accessToken: token,
        email: email,
        role: role,
        loading: false,
        error: null,
      })

    } else {
      ctx.patchState({
        accessToken: null,
        email: null,
        role: null,
        loading: false,
        error: null,
      })
    }
  }
  
  @Action(AuthActions.Login)
  login (ctx: StateContext<AuthState>, action: AuthActions.Login) {
    ctx.patchState({ loading: true, error: null})
    // есть запрос на сервер, поэтому используем return и pipe. асинхронная операция
    return this.authService.login(action.payload).pipe(
      tap(
        (response: AuthLoginResponse) => {
          // dispatch - непрямое изменение, нет синхронизации с UI 
          // (мы говорим что в loginSuccess action будет вызван с этими данными)
          
          ctx.dispatch(new AuthActions.LoginSuccess(
            {
              access_token: response.access_token,
              email: response.email,
              role: response.role
            }
          ));
        }
      ),
      catchError (
        (error: Error) => {
          ctx.dispatch(
            new AuthActions.LoginFailure(error.message || 'Ошибка входа')
          );
          return EMPTY; // поток не прерывается, а завершается, ngxs не видит ошибку, action завершён
        }
      )

    )
  }

  @Action(AuthActions.LoginSuccess)
  loginSuccess(
    ctx: StateContext<AuthState>, 
    action: AuthActions.LoginSuccess) {
     // patchState - прямое изменение, есть синхронизация с UI
    ctx.patchState(
      {
        accessToken: action.payload.access_token,
        email: action.payload.email,
        role: action.payload.role,
        loading: false,
        error: null,
      }
    );
    this.router.navigate(['/platform']);
  }

  @Action(AuthActions.LoginFailure)
  loginFailure(ctx: StateContext<AuthState>, action: AuthActions.LoginFailure) {
    ctx.patchState({
      loading: false,
      error: action.error,
    })
  }


  @Action(AuthActions.Logout)
  logout(ctx: StateContext<AuthState>) {
    ctx.patchState({loading: true, error: null});
    // в данном случае просто очистка локалсторадж (синхронная операция, нет запроса к серверу)
    this.authService.logout();
    ctx.setState({
      accessToken: null,
      email: null,
      role: null,
      loading: false,
      error: null,
    })

  }
}