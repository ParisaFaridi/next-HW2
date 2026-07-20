import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();

  return (
    <div className="flex flex-col gap-3 p-6">
      <p>Products List:</p>
      {data.map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.id}`}
          className="block p-3 rounded-md bg-blue-100 hover:bg-blue-300 transition"
        >
          {product.title}
        </Link>
      ))}
    </div>
  );
}
