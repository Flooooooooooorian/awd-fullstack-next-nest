import { Product } from "./Product";

type ProductViewProps = {
  product: Product;
};

export default function ProductView({ product }: ProductViewProps) {
  return (
    <div className="product-view border p-4 rounded shadow-sm">
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <span className="text-lg font-semibold text-green-600">
        ${product.price}
      </span>
    </div>
  );
}
