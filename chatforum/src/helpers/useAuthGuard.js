"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/config/api";
import getcsrftoken from "./getcsrftoken";

// Client-side replacement for the old cookie-reading middleware: the auth
// cookie is set by the backend's own domain, which a Next.js server component
// can't see once frontend and backend live on different domains. Only the
// browser (which holds the cookie) can reliably check auth state.
export default function useAuthGuard({ adminOnly = false } = {}) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const csrftoken = await getcsrftoken();
        const response = await axios.get(`${API_BASE_URL}/api/getprofiledata/`, {
          headers: { "X-CSRFToken": csrftoken.value },
          withCredentials: true,
        });
        const user = response.data && response.data.user;
        if (cancelled) return;

        if (!user || !user.username) {
          router.replace("/login");
          return;
        }
        if (adminOnly && !user.is_superuser) {
          router.replace("/userdashboard");
          return;
        }
        if (!adminOnly && user.is_superuser) {
          router.replace("/adminpanel");
          return;
        }
        setChecked(true);
      } catch (err) {
        if (!cancelled) router.replace("/login");
      }
    }

    check();
    return () => {
      cancelled = true;
    };
  }, [adminOnly, router]);

  return checked;
}
