import { getUsersById } from "_lib/page.js";

export default async function MentorDetail({ params }) {
  const mentor = await getUsersById(params.mentorId);

  return (
    <div>
      <h1>{mentor.firstName} {mentor.lastName}</h1>
      <p>Email: {mentor.email}</p>
      <p>Age: {mentor.age}</p>
    </div>
  );
}