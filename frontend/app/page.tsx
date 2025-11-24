import ProductGallery from "./ProductGallery";
import { Product } from "./Product";

export default async function Home() {
  let products: Product[] = [];
  let errorMessage: string | undefined = undefined;
  try {
    const res = await fetch("http://localhost:3000/products");
    if (!res.ok) {
      throw new Error(`Failed to fetch data, status: ${res.status}`);
    }
    products = await res.json();
  } catch (error) {
    console.error("Data fetching error:", error);
    errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-6xl">
          Welcome to My Online Shop
        </h1>
        {products ? (
          <ProductGallery products={products} />
        ) : (
          <p className="text-red-500">Error: {errorMessage}</p>
        )}
      </main>
    </div>
  );
}
