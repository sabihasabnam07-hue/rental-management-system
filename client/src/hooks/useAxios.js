// Runs a service request and tracks data, loading and error. Re-runs when deps change.
import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../services/api";

export function useAxios(request, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [version, setVersion] = useState(0);
  const key = JSON.stringify(deps);

  useEffect(() => {
    let active = true; // ignore answers that arrive after a newer request
    setState((s) => ({ ...s, loading: true, error: "" }));
    request()
      .then((data) => active && setState({ data, loading: false, error: "" }))
      .catch((err) => active && setState({ data: null, loading: false, error: errorMessage(err) }));
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}
