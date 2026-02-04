import { Course, CourseListItem, LessonContent } from '../../interfaces/course.model';

export namespace CoursesActions {
  export class LoadCourses {
    static readonly type = '[Courses] Load Courses';
  }

  export class LoadCoursesSuccess {
    static readonly type = '[Courses] Load Courses Success';
    constructor(public courses: CourseListItem[]) {}
  }

  export class LoadCoursesFailure {
    static readonly type = '[Courses] Load Courses Failure';
    constructor(public error: string) {}
  }

  export class LoadCourseById {
    static readonly type = '[Courses] Load Course By Id';
    constructor(public id: number) {}
  }

  export class LoadCourseByIdSuccess {
    static readonly type = '[Courses] Load Course By Id Success';
    constructor(public course: Course) {}
  }

  export class LoadCourseByIdFailure {
    static readonly type = '[Courses] Load Course By Id Failure';
    constructor(public error: string) {}
  }

  export class LoadLesson {
    static readonly type = '[Courses] Load Lesson';
    constructor(
      public courseId: number,
      public lessonId: number
    ) {}
  }

  export class LoadLessonSuccess {
    static readonly type = '[Courses] Load Lesson Success';
    constructor(public lesson: LessonContent) {}
  }

  export class LoadLessonFailure {
    static readonly type = '[Courses] Load Lesson Failure';
    constructor(public error: string) {}
  }

  export class ClearCurrentCourse {
    static readonly type = '[Courses] Clear Current Course';
  }

  export class ClearCurrentLesson {
    static readonly type = '[Courses] Clear Current Lesson';
  }

  export class ClearError {
    static readonly type = '[Courses] Clear Error';
  }
}
