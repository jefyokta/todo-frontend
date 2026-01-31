import { StarsBackground } from "~/components/animate-ui/components/stars"
import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import { useNavigate } from "react-router"

export function Welcome() {
  const router = useNavigate()

  return (
    <main className="relative w-screen h-screen flex items-center justify-center overflow-hidden">
      <StarsBackground
        starColor="#000"
        className={cn(
          'absolute inset-0 flex items-center justify-center',
          'dark:bg-[radial-gradient(ellipse_at_bottom,_#262626_0%,_#000_100%)]',
          'bg-[radial-gradient(ellipse_at_bottom,_#f5f5f5_0%,_#fff_100%)]'
        )}
      />

      <div className="relative z-10  rounded-xl bg-neutral-100 shadow p-10 flex flex-col items-center space-y-6 w-[90%] max-w-md">
        <h1 className="text-4xl font-bold text-center">
          TodoApp
        </h1>
        <p className="text-center text-gray-500 dark:text-gray-400">
          Organize your tasks and boost productivity!
        </p>

        <div className="flex gap-4 w-full">
          <Button
            className="flex-1"
            onClick={() => router("/login")}
          >
            Login
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => router("/register")}
          >
            Register
          </Button>
        </div>
      </div>
    </main>
  )
}
