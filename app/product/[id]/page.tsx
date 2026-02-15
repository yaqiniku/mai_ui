export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6 text-center px-6">
        <div className="text-6xl mb-4">📦</div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#0a1e5e]">Product Details</h1>
        <p className="text-lg text-gray-500 max-w-md">This page is currently under construction. Please check back soon.</p>
      </div>
    </div>
  );
}
