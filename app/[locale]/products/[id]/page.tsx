export default function ProductPage({
  params: { id, locale },
}: {
  params: { id: number; locale: string };
}) {
  const product = { id, name: `Product ${id}`, locale };

  return (
    <div>
      <h1>
        Product page {product.name} ({locale})
      </h1>
    </div>
  );
}
