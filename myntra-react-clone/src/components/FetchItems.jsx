import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const API_BASE = import.meta.env.VITE_API_URL || "";

function FetchItems() {
  const fetchStatus = useSelector((state) => state.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone || fetchStatus.error) return;

    const controller = new AbortController();
    const signal = controller.signal;
    dispatch(fetchStatusActions.markFetchingStarted());

    fetch(`${API_BASE}/api/items`, { signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(({ items }) => {
        dispatch(fetchStatusActions.markFetchDone());
        dispatch(fetchStatusActions.markFetchingFinisihed());
        dispatch(itemsActions.addInitialItems(items || []));
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        dispatch(fetchStatusActions.markFetchError(err.message));
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus.fetchDone, fetchStatus.error, dispatch]);

  return null;
}

export default FetchItems;
