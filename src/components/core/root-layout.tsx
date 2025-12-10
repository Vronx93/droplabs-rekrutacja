import { Outlet } from "react-router";
import Header from "./header";
import Footer from "./footer";

export default function RootLayout() {
  return (
    <div className="flex flex-col">
      <Header />
      <div className="flex flex-col w-full max-w-5xl mx-auto p-6 min-h-full">
        <main className="grow min-h-custom-screen">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
