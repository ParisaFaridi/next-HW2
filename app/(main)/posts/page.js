import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!response.ok || response.status == "404") {
    return notFound();
  }
  const data = await response.json();

  return (
    <div className="flex flex-col gap-3 p-6">
      <p>Posts List:</p>
      {data.map((post) => (
        <div
          key={post.id}
          className="block p-3 rounded-md bg-blue-100 hover:bg-blue-300 transition"
        >
          <p>UserId: {post.userId}</p>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}
