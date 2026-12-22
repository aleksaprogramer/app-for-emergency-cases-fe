import { type InputHTMLAttributes } from "react";
import { type FieldError, type UseFormRegisterReturn } from "react-hook-form";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

export function FormInput({ label, registration, error, ...props }: FormInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-white mb-1.5">
        {label}
      </label>
      <input
        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray/50 focus:outline-none focus:border-brand-orange transition-colors"
        {...registration}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error.message}</p>}
    </div>
  );
}
