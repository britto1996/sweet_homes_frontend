"use client";

import Link from "next/link";
import React from "react";
import { PATHS } from "@/constants/path";
import { useI18n } from "../I18n/I18nProvider";
import { useWishlist } from "../Wishlist/WishlistProvider";
import { useAuth } from "../Auth/AuthProvider";
import { ShoppingBag } from "lucide-react";

const Header = () => {
  const { locale, currency, setLocale, setCurrency, t } = useI18n();
  const { count: wishlistCount } = useWishlist();
  const { user, profile, logout } = useAuth();

  const displayEmail = profile?.email ?? user?.email;
  const displayRole = profile?.role ?? user?.role;
  const roleLabel =
    displayRole === "buyer" || displayRole === "user"
      ? t("auth.buyer")
      : displayRole === "seller" || displayRole === "admin"
        ? t("auth.seller")
        : null;
  const avatarLetter = (profile?.email ?? user?.email ?? "?")
    .charAt(0)
    .toUpperCase();
  const avatarImageUrl = profile?.imageUrl ?? null;

  return (
    <header className="sticky top-0 z-50 border-b border-base-200/70 bg-base-100/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href={PATHS.home} className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-content shadow-sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 11.5 12 4l9 7.5v8.5a2 2 0 0 1-2 2h-4v-6a3 3 0 0 0-6 0v6H5a2 2 0 0 1-2-2v-8.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              {t("brand.name")}
            </div>
            <div className="text-xs opacity-70">{t("brand.tagline")}</div>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
