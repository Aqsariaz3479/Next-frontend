import Link from "next/app";

const year = new Date(). getFullYear();

const month = new Date().getMonth() + 1;

<li key={post.id}>
    <Link href={`/platforms/blogs/${year}/${month}/${post.slug}`}>
    <h2>{post.title}</h2>
    </Link>
</li>