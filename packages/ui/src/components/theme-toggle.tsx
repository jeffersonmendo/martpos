"use client";

import { useTheme } from "next-themes";
import { Button } from "@workspace/ui/components/button";

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {label}
    </Button>
  );
}
