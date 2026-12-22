import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const API_BASE = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");

function App() {
  const fetchStatus = useSelector((state) => state.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone || fetchStatus.error) return;

    const controller = new AbortController();
    const signal = controller.signal;
    dispatch(fetchStatusActions.markFetchingStarted());

    fetch(`${API_BASE}/api/items`, { signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        return res.json();
      })
      .then(({ items }) => {
        dispatch(fetchStatusActions.markFetchDone());
        dispatch(fetchStatusActions.markFetchingFinisihed());
        dispatch(itemsActions.addInitialItems(items || []));
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        dispatch(
          fetchStatusActions.markFetchError(
            err.message || "Unable to connect to the server."
          )
        );
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus.fetchDone, fetchStatus.error, dispatch]);

  return (
    <>
      <Header />
      {fetchStatus.currentlyFetching ? (
        <Loader />
      ) : fetchStatus.error ? (
        <main className="status-empty-state">
          <h3>Could not load products</h3>
          <p>{fetchStatus.error}</p>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => dispatch(fetchStatusActions.resetFetchStatus())}
          >
            Retry
          </button>
        </main>
      ) : (
        <Outlet />
      )}
      <Footer />
    </>
  );
}

export default App;
