export default function Products() {
  return (

    <section className="max-w-6xl mx-auto py-20 px-4">

      <h1 className="text-4xl font-bold mb-10 text-center">
        Our Products
      </h1>

      <div className="space-y-10">

        <div className="bg-white p-8 shadow rounded">
          <h2 className="text-2xl font-bold mb-4">
            Retail POS System
          </h2>

          <p>
            Our POS system helps businesses manage inventory,
            process sales, and generate reports efficiently.
          </p>

          <ul className="mt-4 list-disc ml-6">
            <li>Inventory management</li>
            <li>Sales tracking</li>
            <li>Receipt generation</li>
            <li>M-Pesa integration</li>
            <li>Offline functionality</li>
          </ul>
        </div>

        <div className="bg-white p-8 shadow rounded">
          <h2 className="text-2xl font-bold mb-4">
            AI Business Assistant
          </h2>

          <p>
            Our upcoming AI assistant will analyze sales data,
            predict stock needs and provide business insights.
          </p>
        </div>

      </div>

    </section>
  )
}