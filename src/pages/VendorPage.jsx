import { useParams, useSearchParams } from "react-router";
import Menu from "../components/Menu.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendorDetails } from "../hooks/useVendorDetails.js";
import { useAuth } from "../hooks/useAuth.js";
import { useSearchHistory } from "../hooks/useSearchHistory.js";
import { useMenuSearch } from "../hooks/useMenuSearch.js";

function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendorDetails(id);

  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const { history, addSearch } = useSearchHistory(user?.uid);

  const searchTerm = searchParams.get("q") || "";

  const {
    items: searchedItems,
    loading: searchLoading,
    error: searchError,
  } = useMenuSearch(id, searchTerm);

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

  // Attach vendor details to every menu item.
  const vendorMenu = menu.map((item) => ({
    ...item,
    vendorId: id,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  // Attach vendor details to searched menu items too.
  const filteredMenu = searchTerm.trim()
    ? searchedItems.map((item) => ({
        ...item,
        vendorId: id,
        vendorName: vendor.name,
        vendorOwnerUid: vendor.ownerUid ?? null,
      }))
    : vendorMenu;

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
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        recentSearches={history}
        onSelectSearch={handleSelectSearch}
      />

      {searchLoading && <p>Searching menu...</p>}
      {searchError && <p className="field-error">{searchError}</p>}

      {!searchLoading && !searchError && <Menu items={filteredMenu} />}
    </>
  );
}

export default VendorPage;
