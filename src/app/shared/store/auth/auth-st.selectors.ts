import { Selector } from "@ngxs/store";
import { AuthStState } from "./auth-st.state";
// чтобы названий не было одинаковых
import { AuthState as AuthStateModel } from "../../interfaces/state-interfaces/auth-state.interface";



export class AuthStSelectors{
  @Selector([AuthStState])
  static accessToken(state: AuthStateModel): string | null {
    return state.accessToken;
  }

  
  @Selector([AuthStState])
  static email(state: AuthStateModel): string | null {
    return state.email;
  }

  @Selector([AuthStState])
  static role(state: AuthStateModel): string | null {
      return state.role;
  }

  @Selector([AuthStState])
  static loading(state: AuthStateModel): boolean {
    return state.loading;
  }

  @Selector([AuthStState])
  static error(state: AuthStateModel): string | null {
    return state.error;
  }

  @Selector([AuthStState])
  static isAuthenticated(state: AuthStateModel): boolean {
    // !! - преобразование в boolean
    return !!state.accessToken;
  }
}
