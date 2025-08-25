import { Course } from "./course.ts";
import { Student } from "./student.ts";

const s1 = new Student(101, "Somchai");
const s2 = new Student(102, "Somsri");
const s3 = new Student(103, "Wanchai");

// ใส่วิชา 4 วิชา
s1.addCourse(new Course("Math", 3.5));
s1.addCourse(new Course("English", 3.0));
s1.addCourse(new Course("Programming", 4.0));
s1.addCourse(new Course("Database", 3.2));

s2.addCourse(new Course("Math", 2.8));
s2.addCourse(new Course("English", 3.5));
s2.addCourse(new Course("Programming", 3.0));
s2.addCourse(new Course("Database", 2.9));

s3.addCourse(new Course("Math", 3.9));
s3.addCourse(new Course("English", 3.7));
s3.addCourse(new Course("Programming", 4.0));
s3.addCourse(new Course("Database", 3.8));

console.log("=== ข้อมูลนักศึกษารอบแรก ===");
s1.showInfo();
s2.showInfo();
s3.showInfo();

s1.addCourse(new Course("AI", 3.7));
s2.addCourse(new Course("AI", 2.5));
s3.addCourse(new Course("AI", 4.0));

console.log("\n=== ข้อมูลนักศึกษาหลังเพิ่มวิชาใหม่ ===");
s1.showInfo();
s2.showInfo();
s3.showInfo();
