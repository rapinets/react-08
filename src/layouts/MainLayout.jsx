import { Outlet } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";

function MainLayout() {
  return (
    <div className="flex flex-col min-h-full w-screen">
      <header className="bg-gray-500 py-5 sticky">
        <Header />
      </header>
      <main className="grow">
        <Outlet />
      </main>
      <footer className="bg-gray-500 py-5">
        <Footer />
      </footer>
    </div>
  );
}

export default MainLayout;