import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
  Input,
} from "@metube/ui"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { forgotPasswordDto } from "@metube/dto"
import { authClient } from "@/libs/auth-client"
import { useState } from "react"
import { AlertCircle, CheckCircle } from 'lucide-react'
import { toast } from "sonner"
import { z } from "zod"

const schema =
  forgotPasswordDto instanceof z.ZodType
    ? forgotPasswordDto
    : z.object({ email: z.string().email("Please enter a valid email") })

type FormValues = z.infer<typeof schema>

const ForgotPassword = () => {
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
    },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      const origin = window.location.origin

      const resetRes = await authClient.forgetPassword({
        email: values.email,
        redirectTo: origin + "/reset-password",
      })

      if (resetRes.data) {
        setSuccess(true)
        toast("Password reset email sent!", {
          icon: <CheckCircle className="text-success size-4" />,
        })
      } else {
        setError(resetRes.error.message || "")
      }
    } catch {
      setError("An unexpected error occurred. Please try again.")
    }
  }

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Forgot Password</CardTitle>
          <CardDescription>Enter your email to receive a password reset link</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert variant="success">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Success</AlertTitle>
                  <AlertDescription>Check your email for the password reset link.</AlertDescription>
                </Alert>
              )}

              <Input
                label="Email"
                type="email"
                required
                placeholder="you@example.com"
                {...register("email")}
                error={errors.email?.message}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Sending..." : "Send Reset Link"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ForgotPassword
