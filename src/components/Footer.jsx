export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-dark-800 px-6 py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <p className="text-sm text-gray-500">
          {currentYear} Matt Corwin. Built with React & Tailwind.
        </p>
        <p className="text-sm text-gray-600">
          AI &amp; Automation Engineer · Local business websites:{' '}
          <a href="https://webbymatt.com" className="text-indigo-300 hover:text-white">Web by Matt</a>
        </p>
      </div>
    </footer>
  )
}
