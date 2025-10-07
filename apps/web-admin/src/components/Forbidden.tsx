import { useNavigate, useRouter } from "@tanstack/react-router";
import { ForbiddenError } from "@metube/ui";

const Forbidden = () => {
  const nav = useNavigate();
  const router = useRouter();

  return (
    <ForbiddenError
      onBack={() => router.history.back()}
      onGoHome={() => nav({ to: "/app" })}
    />
  );
};

export default Forbidden;
