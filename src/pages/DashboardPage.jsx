import { useAuth } from "../hooks/useAuth.js";
import { useSubscription } from "../hooks/useSubscription.js";

import { subscribeToMyVendor, setVendorOpen } from "../services/vendors.js";

import { Loading } from "../components/Status.jsx";
import VendorOrders from "../components/VendorOrders.jsx";
import MenuManager from "../components/MenuManager.jsx";

function formatOpeningHours(value) {
  if (!value) return "Not specified";

  const match = value.match(
    /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*[-–]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i,
  );

  if (!match) return value;

  const startPeriod = (match[3] || "AM").toUpperCase();
  const endPeriod = (
    match[6] || (startPeriod === "AM" ? "PM" : startPeriod)
  ).toUpperCase();

  function formatTime(hour, minutes, period) {
    let formattedHour = Number(hour);

    if (formattedHour > 12) {
      formattedHour -= 12;
    } else if (formattedHour === 0) {
      formattedHour = 12;
    }

    const minuteText = minutes && minutes !== "00" ? `:${minutes}` : "";

    return `${formattedHour}${minuteText} ${period}`;
  }

  return `${formatTime(match[1], match[2], startPeriod)} – ${formatTime(match[4], match[5], endPeriod)}`;
}

function DashboardPage() {
  const { user } = useAuth();

  const {
    data: vendor,
    loading,
    error,
  } = useSubscription(subscribeToMyVendor, [user?.uid]);

  async function handleToggleOpen() {
    try {
      await setVendorOpen(vendor.id, !vendor.isOpen);
    } catch (err) {
      console.error("Could not update shop status:", err);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return <p className="field-error">{error}</p>;
  }

  if (!vendor) {
    return (
      <section className="vendor-dashboard">
        <h2>Vendor dashboard</h2>
        <p className="muted">No shop is currently assigned to your account.</p>
      </section>
    );
  }

  if (!vendor.approved) {
    return (
      <section className="vendor-dashboard">
        <h2>Vendor dashboard</h2>
        <p className="muted">Your shop is waiting for admin approval.</p>
      </section>
    );
  }

  return (
    <main className="vendor-dashboard">
      <section className="card vendor-summary">
        <h2>{vendor.name} Dashboard</h2>

        <div className="vendor-details">
          <p>
            <strong>Location:</strong> {vendor.location}
          </p>

          <p>
            <strong>Opening hours:</strong>{" "}
            {formatOpeningHours(vendor.openHours)}
          </p>

          <p>
            <strong>Shop status:</strong>{" "}
            <span className={vendor.isOpen ? "status-open" : "status-closed"}>
              {vendor.isOpen ? "Open" : "Closed"}
            </span>
          </p>
        </div>

        <button type="button" className="btn" onClick={handleToggleOpen}>
          {vendor.isOpen ? "Close shop" : "Open shop"}
        </button>
      </section>

      <MenuManager vendorId={vendor.id} />

      <section className="vendor-dashboard__orders">
        <VendorOrders />
      </section>
    </main>
  );
}

export default DashboardPage;
