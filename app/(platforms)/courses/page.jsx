import { getCourses } from "@/app/_lib/api";
import Link from "next/link";

export default async function CoursesPage() {
  const data = await getCourses();
  const courses = data.json();

  return (
    <div>
      <h1>All Courses</h1>

      {courses.products.map((course) => (
        <div key={course.id}>
          <h3>{course.title}</h3>

          <Link href={`/courses/${course.id}`}>
            View Course
          </Link>
        </div> 
      ))}
    </div>
  );
}