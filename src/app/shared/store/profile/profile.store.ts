import { inject, Injectable, Signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { ProfileModel } from '../../interfaces/profile.model';
import { ProfileActions } from './profile.actions';
import { ProfileSelectors } from './profile.selectors';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private store = inject(Store);

  // Signals
  profile: Signal<ProfileModel | null> = this.store.selectSignal(ProfileSelectors.profile);
  loading: Signal<boolean> = this.store.selectSignal(ProfileSelectors.loading);
  error: Signal<string | null> = this.store.selectSignal(ProfileSelectors.error);

  // Methods
  loadProfile(): void {
    this.store.dispatch(new ProfileActions.LoadProfile());
  }

  clearProfile(): void {
    this.store.dispatch(new ProfileActions.ClearProfile());
  }

  clearError(): void {
    this.store.dispatch(new ProfileActions.ClearError());
  }
}
