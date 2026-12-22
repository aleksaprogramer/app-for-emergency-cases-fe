import { type ReactNode } from "react";
import { Link } from "react-router";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLinkTo: string;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
      {/* LEFT HALF */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-md mx-auto">
          <Link to="/" className="text-xl font-bold text-white tracking uppercase">
            Emergency<span className="text-brand-orange">App</span>
          </Link>

          <h1 className="mt-8 text-2xl font-bold text-white">{title}</h1>
          <p className="mt-2 text-sm text-gray">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-6 text-center text-sm text-gray">
            {footerText}{" "}
            <Link to={footerLinkTo} className="text-brand-orange hover:underline font-medium">
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT HALF */}
      <div className="hidden lg:flex items-center justify-center bg-brand-orange p-12">
        {/* HERE GOES THE ILLUSTRATION */}
      </div>
    </div>
  );
}