import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"
import { useState } from "react"
import { useServer } from "~/hooks/use-server"
import { useAuthStore } from "~/stores/auth"
import { useNavigate } from "react-router"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { login } = useServer()


  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const { setUser } = useAuthStore()
  const to = useNavigate()

  const attempt = async () => {
    const result = await login(email, password)
    if (result.success) {
      setUser(result.data.access_token, result.data.user)
      to("/todos")
      return
    }


  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                </div>
                <Input id="password" type="password" required
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
              </Field>
              <Field>
                <Button onClick={async () => await attempt()}>Login</Button>

                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a className="cursor-pointer" onClick={(e) => {
                    e.preventDefault()
                    to("/register")
                  }}>Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
