import { useState } from "react"
import { useNavigate } from "react-router"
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
import { useServer } from "~/hooks/use-server"
import { useAuthStore } from "~/stores/auth"
import type { AuthenticationResult } from "~/types"

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const { post } = useServer()
  const to = useNavigate()

  const { setUser } = useAuthStore()
  const [data, setData] = useState({ name: "", email: "", password: "", password_confirmation: "" })
  const register = async () => {
    const res = await post<AuthenticationResult, { name: string[], email: string[], password: string, password_confirmation: string }>("/login", data)
    if (!res.success) {
      return;
    }
    setUser(res.data.access_token, res.data.user)
    to("/todos")
  }
  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name" type="text" placeholder="John Doe" required
                value={data.name}
                onChange={(e) => setData(prev => ({ name: e.target.value, ...prev }))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={data.email}
                onChange={(e) => setData(prev => ({ email: e.target.value, ...prev }))}

              />

            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" type="password" required
                value={data.password}
                onChange={(e) => setData(prev => ({ password: e.target.value, ...prev }))}

              />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input id="confirm-password" type="password" required
                value={data.password_confirmation}
                onChange={(e) => setData(prev => ({ password_confirmation: e.target.value, ...prev }))}

              />
              <FieldDescription>Please confirm your password.</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button className="cursor-pointer" onClick={async()=>await register()}>Create Account</Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      to("/login")
                    }}
                  >Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
