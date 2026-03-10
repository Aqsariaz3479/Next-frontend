import { getCourseById } from "../../_lib/api";

export default async function CourseDetail({params}){
    const course = await getCourseById(params.cousrseId);
    return (
        <div>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <p>Pice: ${course.price}</p>
        </div>
    );
}