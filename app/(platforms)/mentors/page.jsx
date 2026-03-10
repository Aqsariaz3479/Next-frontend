import Link from "next/link";
import { getUsers } from "../../_lib/api";

export default async function MentorsPage(){
    const data = await getUsers();
    const mentors = data.users;

    return (
        <div>
            <h1>All mentors</h1>
            <ul>
                {mentors.map((mentors) => (
                    <li key={mentors.id}>
                        <Link href={`/platforms/mentors/${mentors.id}`}>
                        {mentors.firstName} {mentors.lastName}
                        </Link>
                    </li>
               ))};
            </ul>
        </div>
    );

}