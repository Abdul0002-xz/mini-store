import Link from "next/link";

export default function HomePage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Welcome to Mini Store</h1>
      <p className="mt-4 text-gray-600">
        Find great products at simple prices.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-block rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
      >
        Shop now
      </Link>
    </section>
  );
}