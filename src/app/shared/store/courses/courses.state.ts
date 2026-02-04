import { Injectable } from '@angular/core';
import { Action, State, StateContext, StateToken } from '@ngxs/store';
import { catchError, tap } from 'rxjs/operators';
import { CoursesService } from '../../services/courses.service';
import { CoursesState as CoursesStateModel } from '../../interfaces/state-interfaces/courses-state.interface';
import { CoursesActions } from './courses.actions';

const COURSES_STATE_TOKEN = new StateToken<CoursesStateModel>('courses');

@State<CoursesStateModel>({
  name: COURSES_STATE_TOKEN,
  defaults: {
    courses: [],
    currentCourse: null,
    currentLesson: null,
    loading: false,
    error: null,
  },
})
@Injectable()
export class CoursesState {
  constructor(private coursesService: CoursesService) {}

  @Action(CoursesActions.LoadCourses)
  loadCourses(ctx: StateContext<CoursesStateModel>) {
    ctx.patchState({ loading: true, error: null });

    return this.coursesService.getCourses().pipe(
      tap((courses) => {
        ctx.dispatch(new CoursesActions.LoadCoursesSuccess(courses));
      }),
      catchError((error) => {
        ctx.dispatch(
          new CoursesActions.LoadCoursesFailure(
            error.message || 'Ошибка загрузки курсов'
          )
        );
        throw error;
      })
    );
  }

  @Action(CoursesActions.LoadCoursesSuccess)
  loadCoursesSuccess(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadCoursesSuccess
  ) {
    ctx.patchState({
      courses: action.courses,
      loading: false,
      error: null,
    });
  }

  @Action(CoursesActions.LoadCoursesFailure)
  loadCoursesFailure(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadCoursesFailure
  ) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(CoursesActions.LoadCourseById)
  loadCourseById(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadCourseById
  ) {
    ctx.patchState({ loading: true, error: null });

    return this.coursesService.getCourseById(action.id).pipe(
      tap((course) => {
        ctx.dispatch(new CoursesActions.LoadCourseByIdSuccess(course));
      }),
      catchError((error) => {
        ctx.dispatch(
          new CoursesActions.LoadCourseByIdFailure(
            error.message || 'Ошибка загрузки курса'
          )
        );
        throw error;
      })
    );
  }

  @Action(CoursesActions.LoadCourseByIdSuccess)
  loadCourseByIdSuccess(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadCourseByIdSuccess
  ) {
    ctx.patchState({
      currentCourse: action.course,
      loading: false,
      error: null,
    });
  }

  @Action(CoursesActions.LoadCourseByIdFailure)
  loadCourseByIdFailure(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadCourseByIdFailure
  ) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(CoursesActions.LoadLesson)
  loadLesson(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadLesson
  ) {
    ctx.patchState({ loading: true, error: null });

    return this.coursesService
      .getLessonById(action.courseId, action.lessonId)
      .pipe(
        tap((lesson) => {
          ctx.dispatch(new CoursesActions.LoadLessonSuccess(lesson));
        }),
        catchError((error) => {
          ctx.dispatch(
            new CoursesActions.LoadLessonFailure(
              error.message || 'Ошибка загрузки урока'
            )
          );
          throw error;
        })
      );
  }

  @Action(CoursesActions.LoadLessonSuccess)
  loadLessonSuccess(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadLessonSuccess
  ) {
    ctx.patchState({
      currentLesson: action.lesson,
      loading: false,
      error: null,
    });
  }

  @Action(CoursesActions.LoadLessonFailure)
  loadLessonFailure(
    ctx: StateContext<CoursesStateModel>,
    action: CoursesActions.LoadLessonFailure
  ) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(CoursesActions.ClearCurrentCourse)
  clearCurrentCourse(ctx: StateContext<CoursesStateModel>) {
    ctx.patchState({ currentCourse: null });
  }

  @Action(CoursesActions.ClearCurrentLesson)
  clearCurrentLesson(ctx: StateContext<CoursesStateModel>) {
    ctx.patchState({ currentLesson: null });
  }

  @Action(CoursesActions.ClearError)
  clearError(ctx: StateContext<CoursesStateModel>) {
    ctx.patchState({ error: null });
  }
}
