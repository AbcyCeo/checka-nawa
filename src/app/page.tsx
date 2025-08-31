function Badge({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#2F4A60] shadow">
      <span className="text-lg">✔</span>
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
}

export default function Home() {
  const categories = [
    "Car Parts","New Car Sales","Used Car Sales","Services","Panel Beating",
    "Rentals & Leasing","Car Wash & Valet","Autocash & Finance","Insurance & Roadside",
    "Upgrades & Customisation","Logistics & Transport","Fuel & Lubricants","Spare Import Agents",
  ];

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero */}
      <section className="bg-[#2F4A60] text-white">
        <div className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-2 gap-8 items-center">
          <img src="/mascot.svg" alt="CheckaNawa Mascot" className="w-56 h-auto mx-auto md:mx-0" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">What are you looking for?</h1>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type part, service, or car..."
                className="flex-1 p-3 rounded-lg text-black"
              />
              <button className="bg-[#F18F01] px-4 py-3 rounded-lg font-semibold">Search</button>
              <button aria-label="Voice" className="bg-white text-[#2F4A60] px-4 py-3 rounded-lg font-semibold">🎤</button>
              <button aria-label="Upload photo" className="bg-white text-[#2F4A60] px-4 py-3 rounded-lg font-semibold">📷</button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <h2 className="text-xl font-semibold mb-4">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat} className="rounded-lg p-5 text-center bg-white shadow border">
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Quote preview */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <h2 className="text-xl font-semibold mb-4">Preview: 3-Quote Certificate</h2>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <div className="h-36 rounded-lg bg-gray-100 grid place-items-center text-gray-500">
              Mock PDF preview (logos/prices blurred)
            </div>
          </div>
          <div className="w-full md:w-56 grid gap-3">
            <Badge text="Audit Ready" />
            <Badge text="3-Quote Certificate" />
            <Badge text="Verified Suppliers" />
          </div>
        </div>
      </section>

      {/* Onboarding strip */}
      <section className="bg-white border-t">
        <div className="mx-auto max-w-6xl px-6 py-6 grid md:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-lg bg-gray-50">1) Describe need</div>
          <div className="p-4 rounded-lg bg-gray-50">2) Get 3 quotes</div>
          <div className="p-4 rounded-lg bg-gray-50">3) Download certificate</div>
        </div>
      </section>

      {/* Sticky bottom bar (mobile) */}
      <div className="fixed inset-x-0 bottom-0 md:hidden">
        <div className="mx-auto max-w-md m-3 rounded-full bg-white shadow-lg border flex justify-around py-3 text-[#2F4A60]">
          <button className="font-semibold">Search</button>
          <button className="font-semibold">Voice</button>
          <button className="font-semibold">Upload</button>
        </div>
      </div>

      {/* Floating bubble */}
      <button
        aria-label="Chat help"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg border bg-white grid place-items-center"
        title="Need help?"
      >
        <img src="/mascot.svg" alt="" className="w-10 h-10" />
      </button>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>© CheckaNawa-AutoQuotes</div>
          <div className="flex gap-6">
            <a href="#">About</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
            <a href="#" className="font-semibold text-[#2F4A60]">Suppliers: claim your slot</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
