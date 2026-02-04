import { computed, inject, Injectable, Signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { LoginFormData } from '../../interfaces/login-form.model';
import { AuthActions } from './auth.actions';
import { AuthSelectors } from './auth.selectors';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private store = inject(Store);

  // Signals
  accessToken: Signal<string | null> = this.store.selectSignal(AuthSelectors.accessToken);
  email: Signal<string | null> = this.store.selectSignal(AuthSelectors.email);
  role: Signal<string | null> = this.store.selectSignal(AuthSelectors.role);
  loading: Signal<boolean> = this.store.selectSignal(AuthSelectors.loading);
  error: Signal<string | null> = this.store.selectSignal(AuthSelectors.error);
  isAuthenticated: Signal<boolean> = computed(() => !!this.accessToken());

  // Methods
  initFromStorage(): void {
    this.store.dispatch(new AuthActions.InitFromStorage());
  }

  login(credentials: LoginFormData): void {
    this.store.dispatch(new AuthActions.Login(credentials));
  }

  logout(): void {
    this.store.dispatch(new AuthActions.Logout());
  }

  clearError(): void {
    this.store.dispatch(new AuthActions.ClearError());
  }
}
