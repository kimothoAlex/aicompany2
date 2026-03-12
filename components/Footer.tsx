export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">

      <div className="max-w-6xl mx-auto text-center">

        <p>
          © {new Date().getFullYear()} NexAgent Technologies
        </p>

        <p className="text-sm text-gray-400">
          AI Powered Business Solutions
        </p>

      </div>

    </footer>
  )
}