import { getPosts } from "../../_lib/api";

export default async function BlogPage() {
  const data = await getPosts();
  const getPosts = data.posts;

  return (
    <div>
      {data.posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
        </div>
      ))}
    </div>
  );
}
 function BlogDetail({ params }) {
  return (
    <div>
      <h1>{params.slug}</h1>
      <p>Published: {params.month}/{params.year}</p>
    </div>
  );
}