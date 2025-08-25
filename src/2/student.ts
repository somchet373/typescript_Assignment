import { Course } from "./course.ts";

export class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string) {
    this.studentID = studentID;
    this.name = name;
    this.courses = [];
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const sum = this.courses.reduce((acc, c) => acc + c.grade, 0);
    return sum / this.courses.length;
  }

  showInfo(): void {
    console.log(`\nStudent ID: ${this.studentID}, Name: ${this.name}`);
    this.courses.forEach((c) =>
      console.log(`Course: ${c.courseName}, Grade: ${c.grade}`)
    );
    console.log(`>> GPA: ${this.getAverage().toFixed(2)}`);
  }
}
