export default function CommunityPage() {
  return (
    <main className="min-h-screen px-6 py-12 bg-black text-white">
      <div className="max-w-2xl mx-auto space-y-6">

        <h1 className="text-3xl font-bold mb-6">
          Community Feed
        </h1>

        {/* Post Card */}
        <div className="border border-gray-800 rounded-xl p-6">
          <h2 className="font-semibold text-lg">Ajay Kumar</h2>
          <p className="text-gray-400 text-sm mb-3">UI/UX Designer</p>
          <p>
            Just finished redesigning a SaaS dashboard with better hierarchy
            and spacing. What do you think about using glassmorphism for
            enterprise tools?
          </p>
        </div>

        {/* Post Card */}
        <div className="border border-gray-800 rounded-xl p-6">
          <h2 className="font-semibold text-lg">Riya Sharma</h2>
          <p className="text-gray-400 text-sm mb-3">Product Designer</p>
          <p>
            Does anyone have good case study examples for AI-based products?
            Trying to improve storytelling.
          </p>
        </div>

      </div>
    </main>
  );
}