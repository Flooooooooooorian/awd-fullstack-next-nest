import ProductView from "./ProductView";
import { Product } from "./Product";

export type ProductsGalleryProps = {
  products: Product[];
};

export default function ProductGallery({ products }: ProductsGalleryProps) {
  return (
    <div className="product-gallery grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductView key={product.id} product={product} />
      ))}
    </div>
  );
}
