import { Selector } from '@ngxs/store';
import { ProfileState } from './profile.state';
import { ProfileState as ProfileStateModel } from '../../interfaces/state-interfaces/profile-state.interface';
import { ProfileModel } from '../../interfaces/profile.model';

export class ProfileSelectors {
  @Selector([ProfileState])
  static profile(state: ProfileStateModel): ProfileModel | null {
    return state.profile;
  }

  @Selector([ProfileState])
  static loading(state: ProfileStateModel): boolean {
    return state.loading;
  }

  @Selector([ProfileState])
  static error(state: ProfileStateModel): string | null {
    return state.error;
  }
}
