"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, loginSchema } from "@/lib/validations/login-schema";

export default function LoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    setIsSubmitting(true);
    setAuthError(null);
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (!result || result.error) {
        setAuthError("Invalid email or password.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setAuthError("Sign in failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center p-6">
      <main className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10">
        {/* Branding */}
        <section className="lg:col-span-5 bg-on-background p-12 lg:p-20 flex flex-col justify-between relative overflow-hidden min-h-[400px] lg:min-h-[700px]">
          <div className="z-10">
            <div className="flex items-center gap-2 mb-12">
              <div className="w-10 h-10 bg-primary-container rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary">
                  shield_person
                </span>
              </div>

              <span className="text-xl font-bold tracking-tighter text-white">
                Gmax Digital
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-6">
              The agency that
              <br />
              <span className="text-primary-container">gets paid last.</span>
            </h1>

            <p className="text-on-surface-variant text-lg leading-relaxed max-w-sm opacity-80">
              Admin access for Gmax Digital.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="lg:col-span-7 bg-white p-8 lg:p-24 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <header className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2">
                Welcome Back
              </h2>

              <p className="text-on-surface-variant font-medium">
                Enter your credentials to manage Gmax Digital.
              </p>
            </header>

            <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
              {authError && (
                <p role="alert" className="text-secondary text-sm">
                  {authError}
                </p>
              )}
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-bold uppercase mb-2"
                >
                  Corporate Email
                </label>

                <input
                  id="admin-email"
                  {...register("email")}
                  type="email"
                  autoComplete="username"
                  placeholder="name@gmaxdigital.com"
                  className="w-full border-b-2 border-surface-container pb-3 bg-transparent focus:outline-none focus:border-primary"
                />
                {errors.email && (
                  <p className="text-secondary text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase mb-2"
                >
                  Access Key
                </label>

                <input
                  id="admin-password"
                  {...register("password")}
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full border-b-2 border-surface-container pb-3 bg-transparent focus:outline-none focus:border-primary"
                />
                {errors.password && (
                  <p className="text-secondary text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary-container text-on-primary font-bold rounded"
              >
                {isSubmitting ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
