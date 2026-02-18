import { Moon, Sun, Laptop } from "lucide-react"
import { useTheme } from "@/hooks/useTheme"
import { Button } from "./ui/button"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2 p-2 bg-muted rounded-lg w-fit">
      <Button
        variant={theme === "light" ? "default" : "ghost"}
        size="icon"
        onClick={() => setTheme("light")}
        aria-label="Light theme"
      >
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      </Button>

      <Button
        variant={theme === "dark" ? "default" : "ghost"}
        size="icon"
        onClick={() => setTheme("dark")}
        aria-label="Dark theme"
      >
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      </Button>

      <Button
        variant={theme === "system" ? "default" : "ghost"}
        size="icon"
        onClick={() => setTheme("system")}
        aria-label="System theme"
      >
        <Laptop className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    </div>
  )
}
