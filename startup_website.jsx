export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">RedBull Delivery Canada</h1>
      <p className="text-lg mb-6 max-w-xl">
        We deliver cold RedBull cans straight to your door. Fast, cheap, and reliable.
      </p>
      <button className="px-6 py-3 bg-red-600 text-white rounded-2xl shadow-lg">Order Now</button>

      {/* 4 Ps of Marketing */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left">
        <h2 className="text-2xl font-bold mb-4">The 4 Ps of RedBull Delivery</h2>
        <h3 className="text-xl font-semibold mt-4">Product</h3>
        <p className="mb-4">Cold RedBull cans delivered to your door. Single cans, 4-pack, 12-pack, or bulk orders available.</p>

        <h3 className="text-xl font-semibold mt-4">Price</h3>
        <p className="mb-4">Competitive pricing starting at $3.50 per can. Discounts available for bulk orders.</p>

        <h3 className="text-xl font-semibold mt-4">Place</h3>
        <p className="mb-4">Serving Mississauga, Toronto, Brampton, and Oakville. Fast local delivery within 30–60 minutes.</p>

        <h3 className="text-xl font-semibold mt-4">Promotion</h3>
        <p className="mb-4">Instagram ads, referral discounts, student deals, and late-night delivery promos.</p>
      </div>

      {/* Product Catalog */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left">
        <h2 className="text-2xl font-bold mb-6">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Single Can</h3>
            <p>$3.50</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">4-Pack</h3>
            <p>$12.00</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">12-Pack</h3>
            <p>$32.00</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Bulk Order</h3>
            <p>Contact for pricing</p>
          </div>
        </div>
      </div>

      {/* Delivery Fee Calculator */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left">
        <h2 className="text-2xl font-bold mb-4">Delivery Fee Calculator</h2>
        <p className="mb-4">Flat rate: $5 in Mississauga, $7 in Toronto/Brampton, $8 in Oakville.</p>
        <p className="font-semibold">(Interactive calculator can be added later)</p>
      </div>

      {/* Checkout Section */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <p className="mb-4">To place an order, message us on WhatsApp with your product choice and location.</p>
        <button className="px-6 py-3 bg-green-600 text-white rounded-2xl shadow-lg">Order on WhatsApp</button>
      </div>

      {/* Logo Placeholder */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left text-center">
        <h2 className="text-2xl font-bold mb-4">Brand Logo</h2>
        <p className="mb-2">(Your official logo will appear here)</p>
        <div className="w-32 h-32 bg-gray-200 rounded-xl mx-auto flex items-center justify-center">Logo</div>
      </div>

      {/* Online Payments Placeholder */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left text-center">
        <h2 className="text-2xl font-bold mb-4">Payment Options</h2>
        <p>Credit/Debit Cards, PayPal, and Apple Pay coming soon!</p>
      </div>

      {/* Live Delivery Tracking Placeholder */}
      <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left text-center">
        <h2 className="text-2xl font-bold mb-4">Live Delivery Tracking</h2>
        <p>Track your RedBull order in real-time (feature coming soon).</p>
      </div>
    </div>
  );
}
