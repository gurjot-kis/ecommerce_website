"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthModals from "../components/AuthModals";
import { useAuth } from "../components/AuthProvider";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function DashboardClient() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <>
      <Header onCartClick={() => {}} onCategoryNavLoaded={() => {}} />

      <section className="section-padding">
        <div className="container">
          <div className="dashboard-card">
            <h1 className="section-title mb-3">Dashboard</h1>
            <p className="text-muted mb-4">
              Welcome back{user?.name ? `, ${user.name}` : ""}.
            </p>
            <Link href="/" className="custom-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <AuthModals />
    </>
  );
}
