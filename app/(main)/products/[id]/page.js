import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  const { id } = await params;
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (
    !response.ok ||
    response.status == "404" ||
    response.headers.get("content-length") == 0
  ) {
    return notFound();
  }
  const data = await response.json();

  return (
    <>
      <h1>{data.title}</h1>
      <p>Price : {` ${data.price}`}</p>
    </>
  );
  return <p>Loading products...</p>;
}
