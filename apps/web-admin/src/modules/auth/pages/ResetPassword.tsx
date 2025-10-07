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
  PasswordField,
} from "@metube/ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/libs/auth-client";
import { useState } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { resetPasswordRoute } from "../routes";

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

const ResetPassword = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = resetPasswordRoute.useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) {
        setError("Invalid or missing reset token.");
        return;
      }

      const resetRes = await authClient.resetPassword({
        token,
        newPassword: values.password,
      });

      if (resetRes.data) {
        setSuccess(true);
        toast("Password reset successfully!", {
          icon: <CheckCircle className="text-success size-4" />,
        });
        setTimeout(() => navigate({ to: "/login" }), 3000);
      } else {
        setError(resetRes.error.message || "");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Reset Password</CardTitle>
          <CardDescription>Enter your new password below</CardDescription>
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
                  <AlertDescription>
                    Your password has been reset successfully. Redirecting to
                    login...
                  </AlertDescription>
                </Alert>
              )}

              <PasswordField
                label="New Password"
                placeholder="Enter new password"
                {...register("password")}
                error={errors.password?.message}
              />

              <PasswordField
                label="Confirm Password"
                placeholder="Confirm new password"
                {...register("confirmPassword")}
                error={errors.confirmPassword?.message}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Resetting..." : "Reset Password"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;
