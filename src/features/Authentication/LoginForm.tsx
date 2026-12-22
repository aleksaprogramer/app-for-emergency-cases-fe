import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { pb } from "../../lib/pb";
import { AuthLayout } from "../../layouts/AuthLayout";
import { FormInput } from "../../components/ui/FormInput";
import { getPocketBaseErrorMessage } from "../../utils/getErrorMessage";
import { type LoginFormData } from "../../types/LoginFormData";

const LoginForm = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    try {

      setServerError(null);
      await pb.collection("users").authWithPassword(data.email, data.password);
      navigate("/");

    } catch (error: unknown) {
      setServerError(getPocketBaseErrorMessage(error));
    }
  };

  return (
    <AuthLayout
      title="Welcome back, operator"
      subtitle="Login to your account to proceed"
      footerText="Don't have an account?"
      footerLinkText="Register"
      footerLinkTo="/register"
    >
      {serverError && (
        <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormInput
          label="Email"
          type="email"
          placeholder="example@primer.com"
          registration={register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email address is not valid",
            },
          })}
          error={errors.email}
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="Input password"
          registration={register("password", {
            required: "Password is required",
          })}
          error={errors.password}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-lg bg-brand-orange hover:bg-brand-orange-hover text-white font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </AuthLayout>
  );
}

export default LoginForm;