import { ProfileModel } from '../../interfaces/profile.model';

export namespace ProfileActions {
  export class LoadProfile {
    static readonly type = '[Profile] Load Profile';
  }

  export class LoadProfileSuccess {
    static readonly type = '[Profile] Load Profile Success';
    constructor(public profile: ProfileModel) {}
  }

  export class LoadProfileFailure {
    static readonly type = '[Profile] Load Profile Failure';
    constructor(public error: string) {}
  }

  export class ClearProfile {
    static readonly type = '[Profile] Clear Profile';
  }

  export class ClearError {
    static readonly type = '[Profile] Clear Error';
  }
}
