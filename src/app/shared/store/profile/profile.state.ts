import { Injectable } from '@angular/core';
import { Action, State, StateContext, StateToken } from '@ngxs/store';
import { catchError, tap } from 'rxjs/operators';
import { Profile } from '../../services/profile.service';
import { ProfileState as ProfileStateModel } from '../../interfaces/state-interfaces/profile-state.interface';
import { ProfileActions } from './profile.actions';

const PROFILE_STATE_TOKEN = new StateToken<ProfileStateModel>('profile');

@State<ProfileStateModel>({
  name: PROFILE_STATE_TOKEN,
  defaults: {
    profile: null,
    loading: false,
    error: null,
  },
})
@Injectable()
export class ProfileState {
  constructor(private profileService: Profile) {}

  @Action(ProfileActions.LoadProfile)
  loadProfile(ctx: StateContext<ProfileStateModel>) {
    ctx.patchState({ loading: true, error: null });

    return this.profileService.getProfile().pipe(
      tap((profile) => {
        ctx.dispatch(new ProfileActions.LoadProfileSuccess(profile));
      }),
      catchError((error) => {
        ctx.dispatch(
          new ProfileActions.LoadProfileFailure(
            error.message || 'Ошибка загрузки профиля'
          )
        );
        throw error;
      })
    );
  }

  @Action(ProfileActions.LoadProfileSuccess)
  loadProfileSuccess(
    ctx: StateContext<ProfileStateModel>,
    action: ProfileActions.LoadProfileSuccess
  ) {
    ctx.patchState({
      profile: action.profile,
      loading: false,
      error: null,
    });
  }

  @Action(ProfileActions.LoadProfileFailure)
  loadProfileFailure(
    ctx: StateContext<ProfileStateModel>,
    action: ProfileActions.LoadProfileFailure
  ) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(ProfileActions.ClearProfile)
  clearProfile(ctx: StateContext<ProfileStateModel>) {
    ctx.setState({
      profile: null,
      loading: false,
      error: null,
    });
  }

  @Action(ProfileActions.ClearError)
  clearError(ctx: StateContext<ProfileStateModel>) {
    ctx.patchState({ error: null });
  }
}
