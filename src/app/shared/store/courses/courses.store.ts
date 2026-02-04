import { inject, Injectable, Signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { Course, CourseListItem, LessonContent } from '../../interfaces/course.model';
import { CoursesActions } from './courses.actions';
import { CoursesSelectors } from './courses.selectors';

@Injectable({ providedIn: 'root' })
export class CoursesStore {
  private store = inject(Store);

  // Signals
  courses: Signal<CourseListItem[]> = this.store.selectSignal(CoursesSelectors.courses);
  currentCourse: Signal<Course | null> = this.store.selectSignal(CoursesSelectors.currentCourse);
  currentLesson: Signal<LessonContent | null> = this.store.selectSignal(CoursesSelectors.currentLesson);
  loading: Signal<boolean> = this.store.selectSignal(CoursesSelectors.loading);
  error: Signal<string | null> = this.store.selectSignal(CoursesSelectors.error);

  // Methods
  loadCourses(): void {
    this.store.dispatch(new CoursesActions.LoadCourses());
  }

  loadCourseById(id: number): void {
    this.store.dispatch(new CoursesActions.LoadCourseById(id));
  }

  loadLesson(courseId: number, lessonId: number): void {
    this.store.dispatch(new CoursesActions.LoadLesson(courseId, lessonId));
  }

  clearCurrentCourse(): void {
    this.store.dispatch(new CoursesActions.ClearCurrentCourse());
  }

  clearCurrentLesson(): void {
    this.store.dispatch(new CoursesActions.ClearCurrentLesson());
  }

  clearError(): void {
    this.store.dispatch(new CoursesActions.ClearError());
  }
}
