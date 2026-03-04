// "use client"

// import { QueryClientProvider } from "@tanstack/react-query"
// import { getQueryClient } from "./get-query-client"
// import { Toaster } from "sonner"
// import { CookiesProvider } from "react-cookie"

// export default function QueryProvider({ children }: { children: React.ReactNode }) {
//     const queryClient = getQueryClient()
//     return (
//         <QueryClientProvider client={queryClient}>
//             <CookiesProvider>
//                 <Toaster />
//           {children}
//         </CookiesProvider>
//         </QueryClientProvider>
//     )
// }
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "./get-query-client";
import { Toaster } from "sonner";
import { CookiesProvider } from "react-cookie";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = getQueryClient();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <CookiesProvider>
        <Toaster richColors position="top-right" />
        {children}
      </CookiesProvider>
    </QueryClientProvider>
  );
}