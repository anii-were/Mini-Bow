import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Mini Bow.",
};

export default function LoginPage() {
  return (
    <div className="bg-bg">
      <PageHero
        emoji="🧸"
        eyebrow="Admin"
        title={
          <>
            Welcome{" "}
            <span className="text-shimmer text-gold">
              back
            </span>
          </>
        }
        subtitle="Sign in to manage your bows."
      />
      <div className="mx-auto flex max-w-md flex-col items-center px-4 pb-24 sm:px-6">
        <LoginForm />
      </div>
    </div>
  );
}
