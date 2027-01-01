"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

import Card from "../components/UI/Card";
import { useI18n } from "../components/I18n/I18nProvider";
import { useAuth } from "../components/Auth/AuthProvider";
import { useToast } from "../components/UI/Toast";
import { useReusableFormik } from "../lib/forms/useReusableFormik";
import { PATHS } from "@/constants/path";
import Logo from "../components/SweetHomesLogo/logo";
import OAuth from "../components/OAuth";
import sweethomesBg from "./assets/sweethomes_bg.png";

type Values = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const [enablePrivacyPolicy, setEnablePrivacyPolicy] = useState(false);

  const schema = useMemo(() => {
    return Yup.object({
      email: Yup.string()
        .trim()
        .email(t("auth.errors.emailInvalid"))
        .required(t("auth.errors.emailRequired")),
      password: Yup.string().required(t("auth.errors.passwordRequired")),
    });
  }, [t]);

  const formik = useReusableFormik<Values>({
    initialValues: { email: "", password: "" },
    validationSchema: schema,
    onSubmit: async (values, helpers) => {
      try {
        const result = await login({
          email: values.email,
          password: values.password,
        });
        showToast(t("auth.loginSuccess"), "success");
        helpers.resetForm();
        setEnablePrivacyPolicy(enablePrivacyPolicy);
        if (result.requiresOtp) {
          router.push(PATHS.verifyOtp);
        } else {
          router.push(PATHS.home);
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error &&
          err.message !== "INVALID_CREDENTIALS" &&
          err.message !== "LOGIN_FAILED"
            ? err.message
            : t("auth.errors.invalidCredentials");
        showToast(msg, "error");
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });

  const emailHasError = Boolean(formik.touched.email && formik.errors.email);

  const inputBase =
    "input input-bordered w-full bg-base-100 border-2 border-primary/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none";

  useEffect(() => {
    if (user) router.replace(PATHS.home);
  }, [user, router]);

  if (user) {
    return (
      <main className="min-h-[calc(100vh-64px)] sweethomes-hero grid place-items-center px-4 py-10 text-base-content">
        <div className="flex items-center gap-3 rounded-2xl border border-base-200 bg-base-100/70 px-5 py-4 shadow-sm backdrop-blur">
          <span className="loading loading-spinner loading-sm" />
          <span className="text-sm opacity-80">{t("auth.loggingIn")}</span>
        </div>
      </main>
    );
  }

  const handleEmail = () => {
    setEnablePrivacyPolicy(true);
  };

  return (
    <main
      className="overflow-hidden before:content-[''] before:absolute before:inset-0 text-base-content min-h-screen before:bg-[url('/assets/sweethomes_bg.png')]
  before:bg-cover before:hidden sm:before:block before:bg-no-repeat before:bg-center before:opacity-60 before:-z-10 bg-cover bg-center flex items-center justify-center p-6"
    >
      <Card className="shadow-xl backdrop-blur
    flex flex-col gap-4
    mx-auto
    mt-2 sm:mt-24
    mb-8 sm:mb-16
    items-start
    p-6 sm:p-8
    w-full sm:w-88
    max-w-md
    text-gray-500
    rounded-2xl
    bg-white">
        <div className="flex justify-center items-center w-full">
          <Logo />
        </div>
        <div className="text-lg font-bold text-center m-auto text-black items-center">
          {t("auth.loginTitle")}
        </div>
        <form onSubmit={formik.handleSubmit} className="grid gap-4">
          {/* Email */}
          <div className="grid gap-1">
            <div className="text-sm font-medium">{t("auth.email")}</div>
            <div className="relative">
              <input
                name="email"
                type="email"
                onClick={() => handleEmail()}
                className={
                  `${inputBase} pr-10` +
                  (emailHasError
                    ? " input-error border-error focus:border-error focus:ring-error/20"
                    : "")
                }
                placeholder={t("auth.emailPlaceholder")}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                autoComplete="email"
                inputMode="email"
              />
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-60"
              >
                <path
                  d="M4 6h16v12H4V6Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="m4 7 8 6 8-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {emailHasError ? (
              <div className="text-xs text-error">{formik.errors.email}</div>
            ) : null}
          </div>
          {enablePrivacyPolicy && (
            <div className="text-xs text-gray-500">
              We'll send a confirmation code via email{" "}
              <a
                href={PATHS.privacyPolicy}
                className="link link-primary font-bold"
              >
                Privacy Policy
              </a>
            </div>
          )}
          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <span className="loading loading-spinner loading-sm" />
                {t("auth.loggingIn")}
              </span>
            ) : (
              t("actions.login")
            )}
          </button>
        </form>
        <div className="flex items-center gap-3 mb-2">
          <hr className="flex-1 border-t-[1px]-solid-[#ccc]" />
          <span>OR</span>
          <hr className="flex-1 border-t-[1px]-solid-[#ccc]" />
        </div>
        <OAuth google={"/assets/google.png"} apple={"/assets/apple-logo.png"} />
      </Card>
    </main>
  );
}
