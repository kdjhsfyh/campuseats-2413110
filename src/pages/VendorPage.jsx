import { useEffect, useMemo, useRef } from "react";
import { useParams, useSearchParams } from "react-router";
import Menu from "../components/Menu.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendorDetails } from "../hooks/useVendorDetails.js";
import { useAuth } from "../hooks/useAuth.js";
import { useSearchHistory } from "../hooks/useSearchHistory.js";
import { searchMenuItems } from "../features.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendorDetails(id);
  const online = useOnlineStatus();

  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const { history, addSearch } = useSearchHistory(user?.uid);

  const searchTerm = searchParams.get("q") || "";
  const focusParam = searchParams.get("focus");
  const searchRef = useRef(null);

  useEffect(() => {
    if (focusParam !== "search") return;
    let tries = 0;
    const id = setInterval(() => {
      if (searchRef.current) {
        searchRef.current.focus();
        clearInterval(id);
      } else if (++tries >= 50) {
        clearInterval(id);
      }
    }, 100);
    return () => clearInterval(id);
  }, [focusParam]);

  const filteredMenu = useMemo(() => {
    if (!vendor) return [];

    const vendorMenu = menu.map((item) => ({
      ...item,
      vendorId: id,
      vendorName: vendor.name,
      vendorOwnerUid: vendor.ownerUid ?? null,
    }));

    return searchMenuItems(vendorMenu, searchTerm);
  }, [menu, vendor, id, searchTerm]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  }

  if (!vendor) {
    return <h2>Vendor not found</h2>;
  }

  function handleSearchChange(value) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (value) {
        nextParams.set("q", value);
      } else {
        nextParams.delete("q");
      }

      return nextParams;
    });
  }

  function handleSearchSubmit() {
    addSearch(searchTerm);
  }

  function handleSelectSearch(term) {
    handleSearchChange(term);
    addSearch(term);
  }

  return (
    <>
      <h2 className="section-title">Menu: {vendor.name}</h2>

      <SearchBar
        inputRef={searchRef}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        recentSearches={history}
        onSelectSearch={handleSelectSearch}
      />

      {!online && <p className="cache-note">Searching saved menu</p>}

      <Menu
        items={filteredMenu}
        isOpen={vendor.isOpen === true}
        searchTerm={searchTerm}
      />
    </>
  );
}

export default VendorPage;
