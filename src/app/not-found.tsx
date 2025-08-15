export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8 font-sans bg-background text-foreground">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-2">404 — Page not found</h1>
        <p className="text-lg text-muted-foreground">The page you requested could not be found.</p>
      </div>
    </main>
  );
}
