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
  PasswordField,
} from "@metube/ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginDto } from "@metube/dto";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "../stores/useAuthStore";
import { authClient } from "@/libs/auth-client";
import { useState } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const schema =
  loginDto instanceof z.ZodType
    ? loginDto
    : z.object({
      email: z.string().email("Please enter a valid email"),
      password: z.string().min(6, "Password must be at least 6 characters"),
    });

type FormValues = z.infer<typeof schema>;

const Login = () => {
  const nav = useNavigate();
  const { setUser } = useAuthStore();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "admin@gmail.com",
      password: "password",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const signInRes = await authClient.signIn.email({
        ...values,
        rememberMe: true,
      });

      if (signInRes.data) {
        const sessionRes = await authClient.getSession();

        if (sessionRes.data) {
          setUser({
            ...sessionRes.data?.user,
            permissions: sessionRes.data.permissions,
          });
          nav({ to: "/app" });
          toast("Login successful!", {
            icon: <CheckCircle className="text-success size-4" />,
          });
        }

        if (sessionRes.error) return setError(sessionRes.error.message || "");
      } else {
        setError(signInRes.error.message || "");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Sign in using your email and password below
          </CardDescription>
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

              <Input
                label="Email"
                type="email"
                required
                placeholder="you@example.com"
                {...register("email")}
                error={errors.email?.message}
              />

              <div className="">
                <PasswordField
                  label="Password"
                  required
                  placeholder="••••••••"
                  {...register("password")}
                  error={errors.password?.message}
                />

                <div className="text-right">
                  <Link
                    to="/forgot-password"
                    className="ml-auto text-sm underline-offset-4 hover:underline text-link hover:text-link-hover"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </div>
 
          </form>
                     <Button
              type="button"
              onClick={async () => {
                await authClient.signUp.email({
                  email: "admin@gmail.com",
                  name: "admin",
                  password: "password",
                });
              }}
            >
              register
            </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
