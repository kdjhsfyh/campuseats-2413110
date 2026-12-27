import { Outlet } from "react-router";
import { Suspense } from "react";
import Header from "../components/Header.jsx";
import { Loading } from "../components/Status.jsx";
import ReloadPrompt from "../components/ReloadPrompt.jsx";

function Layout() {
  return (
    <>
      <Header />

      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="footer">© 2026 CampusEats BICS 3301, IIUM</footer>
      <ReloadPrompt />
    </>
  );
}

export default Layout;
