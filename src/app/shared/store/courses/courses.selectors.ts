import { Selector } from '@ngxs/store';
import { CoursesState } from './courses.state';
import { CoursesState as CoursesStateModel } from '../../interfaces/state-interfaces/courses-state.interface';
import { Course, CourseListItem, LessonContent } from '../../interfaces/course.model';

export class CoursesSelectors {
  @Selector([CoursesState])
  static courses(state: CoursesStateModel): CourseListItem[] {
    return state.courses;
  }

  @Selector([CoursesState])
  static currentCourse(state: CoursesStateModel): Course | null {
    return state.currentCourse;
  }

  @Selector([CoursesState])
  static currentLesson(state: CoursesStateModel): LessonContent | null {
    return state.currentLesson;
  }

  @Selector([CoursesState])
  static loading(state: CoursesStateModel): boolean {
    return state.loading;
  }

  @Selector([CoursesState])
  static error(state: CoursesStateModel): string | null {
    return state.error;
  }
}
