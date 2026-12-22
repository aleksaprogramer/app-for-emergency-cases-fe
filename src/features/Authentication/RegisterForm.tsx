import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { pb } from "../../lib/pb";
import { AuthLayout } from "../../layouts/AuthLayout";
import { FormInput } from "../../components/ui/FormInput";
import { getPocketBaseErrorMessage } from "../../utils/getErrorMessage";
import { type RegisterFormData } from "../../types/RegisterFormData";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>();

  const password = watch("password");

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setServerError(null);
      await pb.collection("users").create(data);
      await pb.collection("users").authWithPassword(data.email, data.password);
      navigate("/");
    } catch (error: unknown) {
      setServerError(getPocketBaseErrorMessage(error));
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Become brave volonteer"
      footerText="Already have an account"
      footerLinkText="Login"
      footerLinkTo="/login"
    >
      {serverError && (
        <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormInput
          label="Username"
          type="text"
          placeholder="Firstname Lastname"
          registration={register("name", { required: "Username is required" })}
          error={errors.name}
        />

        <FormInput
          label="Email"
          type="email"
          placeholder="example@primer.com"
          registration={register("email", {
            required: "Email address is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email address is not valid.",
            },
          })}
          error={errors.email}
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="Min 8 characters"
          registration={register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password should have at least 8 characters.",
            },
          })}
          error={errors.password}
        />

        <FormInput
          label="Confirm Password"
          type="password"
          placeholder="Reapeat the password"
          registration={register("passwordConfirm", {
            required: "Password confim is required",
            validate: (value) => value === password || "Passwords don't match.",
          })}
          error={errors.passwordConfirm}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-lg bg-brand-orange hover:bg-brand-orange-hover text-white font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Creating account..." : "Register"}
        </button>
      </form>
    </AuthLayout>
  );
}

export default RegisterForm;