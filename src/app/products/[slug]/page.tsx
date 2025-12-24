const ProductDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params; // ✅ unwrap the promise

  console.log(slug);

  return (
    <div className="w-screen  flex justify-center items-center h-screen text-4xl">
      This is a product details page for<span className="px-2">{slug}</span>
    </div>
  );
};

export default ProductDetailsPage;
