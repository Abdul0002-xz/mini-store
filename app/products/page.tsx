import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export const metadata = { title: "Products" };

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section>
      <h1 className="text-2xl font-bold">Products</h1>
      <p className="mt-1 text-gray-600">{products.length} items available</p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}