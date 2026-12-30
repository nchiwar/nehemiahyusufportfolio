import { Outlet } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BinaryBackground } from "@/components/BinaryBackground";

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <BinaryBackground />
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;