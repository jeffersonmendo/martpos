import { Button } from "@workspace/ui/components/button";
import { ThemeToggle } from "@workspace/ui/components/theme-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">MartPOS Web</h1>
      <p className="text-center text-muted-foreground">
        Base UI components and the Luma theme are shared with the desktop app.
      </p>
      <Button>Shared Button</Button>
      <ThemeToggle />
    </main>
  );
}
