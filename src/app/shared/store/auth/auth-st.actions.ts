import { AuthLoginResponse, LoginFormData } from "../../interfaces/login-form.model";


export namespace AuthActions{

  export class InitFromStorage{
    static readonly type ='[Auth] Init From Storage'
  }

  export class Login {
  
    // [Auth] - область/модуль приложения (авторизация)
    // Login - конкретное действие в этом модуле
    
      static readonly type = '[Auth] Login'
      
      // payload - это данные, которые мы отправляем в action (полезная нагрузка)
      constructor (public payload: LoginFormData) {}
      // payload = { email: 'user@mail.com', password: '123' }
  }
  
  export class LoginSuccess {
    static readonly type = '[Auth] Login Success'
  
    constructor (public payload: AuthLoginResponse){}
  }
  
  
  export class LoginFailure {
    static readonly type = '[Auth] Login Failure'
  
    constructor (public error: string){}
  }
  
  export class Logout {
    static readonly type = '[Auth] Logout'
  }
  

}

