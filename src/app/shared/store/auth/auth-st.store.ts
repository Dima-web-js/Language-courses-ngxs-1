import { inject, Signal } from "@angular/core";
import { Store } from "@ngxs/store";
import { AuthStSelectors } from "./auth-st.selectors";
import { LoginFormData } from "../../interfaces/login-form.model";
import { AuthActions } from "./auth-st.actions";

export class AuthStStore {
  private store = inject(Store);

  // Сигналы нужны для удобного чтения данных из store внутри компонентов
  accessToken: Signal<string | null> = this.store.selectSignal(AuthStSelectors.accessToken);
  email: Signal<string | null> = this.store.selectSignal(AuthStSelectors.email);
  role: Signal<string | null> = this.store.selectSignal(AuthStSelectors.role);
  loading: Signal<boolean> = this.store.selectSignal(AuthStSelectors.loading);
  error: Signal<string | null> = this.store.selectSignal(AuthStSelectors.error);

  // Методы нужны для удобного изменения данных в store из компонентов (вызова action из компонента)

  initFromStorage(): void {
    this.store.dispatch(new AuthActions.InitFromStorage());
  }

  login(payload: LoginFormData): void {
    this.store.dispatch(new AuthActions.Login(payload));
  }

  logout(): void {
    this.store.dispatch(new AuthActions.Logout());
  }



}



// как будет в компоненте (использование функций):

// ngOnInit() {
//   // Инициализируем из localStorage при загрузке
//   this.authStore.initFromStorage();
// }

// onSubmit() {
//   if (this.loginForm.valid) {
//     this.authStore.login(this.loginForm.value as LoginFormData);
//   }
// } 

// Использование сигналов в шаблоне для отображения данных:

// <nav>
// <div *ngIf="authStore.isAuthenticated()">
//   <span>{{ authStore.email() }} ({{ authStore.role() }})</span>
//   <button (click)="authStore.logout()">Выйти</button>
// </div>
// <div *ngIf="!authStore.isAuthenticated()">
//   <a routerLink="/login">Войти</a>
// </div>
// </nav>