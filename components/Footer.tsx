export default function Footer() {
  return (
    <footer className="bg-black text-center py-8 text-gray-400">
      <p>
        © {new Date().getFullYear()} KARTHIK REDDY
      </p>

      <p className="mt-2">
        Designed & Developed with ❤️ using Next.js & Tailwind CSS
      </p>
    </footer>
  );
}