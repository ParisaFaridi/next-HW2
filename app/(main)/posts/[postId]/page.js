import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();
  return data.map((post) => ({ postId: `${post.id}` }));
}

export const dynamicParams = true;
export const revalidate = 60;

export default async function PostPage({ params }) {
  const { postId } = await params;
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
  );
  if (!response.ok || response.status == "404") {
    return notFound();
  }
  const data = await response.json();

  return (
    <>
      <h1>{data.title}</h1>
      <p>Body : {` ${data.body}`}</p>
    </>
  );
  return <p>Loading products...</p>;
}
