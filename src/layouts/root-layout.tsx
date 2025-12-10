import Footer from "@/components/core/footer";
import Header from "@/components/core/header";
import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow h-full p-4 md:p-8 xl:p-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
