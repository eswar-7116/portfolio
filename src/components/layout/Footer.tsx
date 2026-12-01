export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 px-4 border-t border-accent/10 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
        <div className="text-foreground/60 text-sm font-mono tracking-wider">
          © {currentYear} Eswar Dudi &middot; Built with Next.js
        </div>
      </div>
    </footer>
  );
}
