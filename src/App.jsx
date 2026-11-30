import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthProvider.jsx";
import CartProvider from "./context/CartProvider.jsx";
import Layout from "./layout/Layout.jsx";

import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SeedPage from "./pages/SeedPage.jsx";
import BecomeVendorPage from "./pages/BecomeVendorPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

import DashboardPage from "./pages/DashboardPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<RoleRoute roles={["vendor"]} />}>
              <Route path="dashboard" element={<DashboardPage />} />
            </Route>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />

              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />

              <Route
                path="cart"
                element={
                  <ProtectedRoute>
                    <CartPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="orders"
                element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="become-vendor"
                element={
                  <ProtectedRoute>
                    <BecomeVendorPage />
                  </ProtectedRoute>
                }
              />

              <Route element={<RoleRoute roles={["admin"]} />}>
                <Route path="admin" element={<AdminPage />} />

                {import.meta.env.DEV && (
                  <Route path="seed" element={<SeedPage />} />
                )}
              </Route>

              {/* Vendor-only page will be added next */}
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
