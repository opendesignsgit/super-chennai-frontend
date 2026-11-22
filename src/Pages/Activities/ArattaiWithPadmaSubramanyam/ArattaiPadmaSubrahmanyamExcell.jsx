import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { formatDateTime } from "../QuizGame/utils/dateTime";
import { API_BASE_URL_API } from "../../../../config";
import {
  ChevronDownIcon,
  ClockIcon,
  UserGroupIcon,
  PhoneIcon,
  AtSymbolIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

const ENDPOINT = `${API_BASE_URL_API}/arattai-padma-subrahmanyam/arattai-padma-subrahmanyam`;

// The list needs the API's ADMIN_SECRET_KEY (sent as the x-admin-key header).
// It is typed in by the admin and kept only for this browser tab, never in the code.
const KEY_STORAGE = "arattaiAdminKey";

const readStoredKey = () => {
  try {
    return sessionStorage.getItem(KEY_STORAGE) || "";
  } catch {
    return "";
  }
};

const storeKey = (key) => {
  try {
    if (key) sessionStorage.setItem(KEY_STORAGE, key);
    else sessionStorage.removeItem(KEY_STORAGE);
  } catch {
    // Storage unavailable (private mode etc.) – the key just isn't remembered.
  }
};

export default function ArattaiPadmaSubrahmanyamExcell() {
  const [adminKey, setAdminKey] = useState(readStoredKey);
  const [keyInput, setKeyInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const fetchData = useCallback(async () => {
    if (!adminKey) return;
    try {
      setLoading(true);
      const res = await axios.get(ENDPOINT, {
        headers: { "x-admin-key": adminKey },
      });

      if (res.data?.success) {
        // Show only registrations whose mobile number was verified
        const verified = res.data.data.filter(
          (d) => d.is_mobile_verified === true
        );
        setData(verified);
        setAuthError("");
      }
    } catch (err) {
      if (err?.response?.status === 403) {
        storeKey("");
        setAdminKey("");
        setAuthError("That admin key was not accepted.");
      } else {
        console.error("Error fetching Padma Subrahmanyam data", err);
      }
    } finally {
      setLoading(false);
    }
  }, [adminKey]);

  useEffect(() => {
    if (!adminKey) return undefined;
    fetchData();
    const interval = setInterval(fetchData, 600000); // Auto-refresh every 10 mins
    return () => clearInterval(interval);
  }, [adminKey, fetchData]);

  const submitKey = (e) => {
    e.preventDefault();
    const key = keyInput.trim();
    if (!key) return;
    storeKey(key);
    setKeyInput("");
    setAdminKey(key);
  };

  const forgetKey = () => {
    storeKey("");
    setAdminKey("");
    setData([]);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aVal = a[sortConfig.key] ?? "";
    const bVal = b[sortConfig.key] ?? "";

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  if (!adminKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 px-4">
        <form
          onSubmit={submitKey}
          className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-5"
        >
          <div className="flex items-center gap-3">
            <LockClosedIcon className="w-7 h-7 text-indigo-700" />
            <h1 className="text-2xl font-bold text-indigo-900">
              Arattai with Dr. Padma Subrahmanyam
            </h1>
          </div>
          <p className="text-gray-600">
            Enter the admin key to view the registrations.
          </p>
          <input
            type="password"
            autoComplete="off"
            placeholder="Admin key"
            className="border p-3 rounded-lg w-full"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
          />
          {authError && (
            <p className="text-rose-600 text-sm font-medium">{authError}</p>
          )}
          <button
            type="submit"
            className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-3 rounded-lg font-semibold"
          >
            View registrations
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Premium Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 py-20 sm:py-32">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent drop-shadow-2xl">
              Arattai with Dr. Padma Subrahmanyam
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Live registrations • Real-time updates • Verified participants only
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 text-lg font-medium">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
                <ClockIcon className="w-6 h-6 text-amber-400" />
                <span>Live • Updates every 10 mins</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
                <UserGroupIcon className="w-6 h-6 text-amber-400" />
                <span>{data.length} Verified Registrations</span>
              </div>
              <button
                type="button"
                onClick={forgetKey}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10"
              >
                <LockClosedIcon className="w-6 h-6 text-amber-400" />
                <span>Lock</span>
              </button>
            </div>
          </div>
        </div>

        {/* Background Glows */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>

      {/* Stats Cards */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6 mb-10 max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-4xl font-bold text-indigo-700 mb-2">
              {data.length}
            </div>
            <div className="text-gray-600 font-medium">Total Verified Registrations</div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-4xl font-bold mb-2">10 min</div>
            <div className="font-medium opacity-90">Auto Refresh Rate</div>
          </div>
        </div>

        {/* Main Table */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50 via-purple-50 to-amber-50">
            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
              Live Registrations
            </h2>
          </div>

          {loading ? (
            <div className="py-20 flex items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 text-white">
                    {[
                      { label: "S.No", key: "id", icon: null },
                      { label: "Name", key: "name", icon: null },
                      { label: "Email", key: "email", icon: AtSymbolIcon },
                      { label: "Phone", key: "phone", icon: PhoneIcon },
                      { label: "Organisation", key: "organisation", icon: BuildingOfficeIcon },
                      { label: "Age", key: "age", icon: null },
                      { label: "Gender", key: "gender", icon: null },
                      { label: "Date", key: "created_at", icon: CalendarIcon },
                      { label: "Time", key: "created_at", icon: ClockIcon },
                    ].map(({ label, key, icon: Icon }) => (
                      <th
                        key={label}
                        className="px-6 py-5 text-left font-semibold text-white/95 relative group cursor-pointer hover:bg-white/20 transition-all duration-200"
                        onClick={() => key !== "id" && handleSort(key)}
                      >
                        <div className="flex items-center gap-2">
                          {Icon && <Icon className="w-5 h-5 text-amber-300" />}
                          {label}
                          {sortConfig.key === key && (
                            <ChevronDownIcon
                              className={`w-4 h-4 transition-transform ${
                                sortConfig.direction === "desc" ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedData.length > 0 ? (
                    sortedData.map((d, i) => {
                      const { date, time } = formatDateTime(d.created_at);
                      return (
                        <tr
                          key={d.id}
                          className="border-b border-gray-50 hover:bg-indigo-50/50 transition-all duration-200 group"
                        >
                          <td className="px-6 py-5 font-medium text-gray-900">
                            {i + 1}
                          </td>
                          <td className="px-6 py-5 font-semibold text-gray-900 group-hover:text-indigo-700">
                            {d.name || "—"}
                          </td>
                          <td className="px-6 py-5 text-gray-600 max-w-xs truncate">
                            {d.email || "—"}
                          </td>
                          <td className="px-6 py-5 font-mono text-sm text-gray-700">
                            {d.phone || "—"}
                          </td>
                          <td className="px-6 py-5 text-gray-600">
                            {d.organisation || "—"}
                          </td>
                          <td className="px-6 py-5 font-semibold text-gray-900">
                            {d.age ?? "—"}
                          </td>
                          <td className="px-6 py-5">
                            {d.gender ? (
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  d.gender === "Male"
                                    ? "bg-blue-100 text-blue-800"
                                    : d.gender === "Female"
                                    ? "bg-pink-100 text-pink-800"
                                    : "bg-purple-100 text-purple-800"
                                }`}
                              >
                                {d.gender}
                              </span>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="px-6 py-5 text-sm text-gray-600 font-medium">
                            {date}
                          </td>
                          <td className="px-6 py-5 text-sm text-gray-600 font-mono">
                            {time}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={9}
                        className="text-center py-12 text-gray-500 font-medium"
                      >
                        No verified registrations found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          <div className="px-8 py-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-t border-emerald-100">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                <ClockIcon className="w-5 h-5" />
                <span>Live Data • Auto-refreshes every 10 minutes</span>
              </div>
              <div className="text-gray-600 font-medium">
                Showing {sortedData.length} verified registrations
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
