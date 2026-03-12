import Hero from "@/components/Hero"

export default function Home() {
  return (
    <div>

      <Hero />

      <section className="max-w-6xl mx-auto py-16 px-4">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Solutions
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 shadow rounded">
            <h3 className="font-bold text-xl mb-3">Retail POS System</h3>
            <p>
              A modern point of sale system for managing sales,
              inventory and reports for small businesses.
            </p>
          </div>

          <div className="bg-white p-6 shadow rounded">
            <h3 className="font-bold text-xl mb-3">Agentic AI</h3>
            <p>
              AI powered assistants that help businesses analyze
              data and automate decision making.
            </p>
          </div>

          <div className="bg-white p-6 shadow rounded">
            <h3 className="font-bold text-xl mb-3">Custom Software</h3>
            <p>
              We develop custom applications tailored for
              business automation and digital transformation.
            </p>
          </div>

        </div>

      </section>

    </div>
  )
}