import { getCourses, getPosts, getUsers } from "../../_lib/api";
export default async function DashboardPage() {
  const [courses, posts, users] = await Promise.all([
    getCourses(),
    getPosts(),
    getUsers(),
  ]);
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total courses: {courses.products.length}</p>
      <p>Total blogs: {posts.posts.length} </p>
      <p> Total Mentors: {users.users.length} </p>
    </div>
  );  
}