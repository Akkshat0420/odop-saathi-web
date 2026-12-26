"use client";

import { useCallback, useEffect, useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

interface AdminUserRow {
  id: string;
  email: string | null;
  phone_number: string | null;
  full_name: string;
  role: string;
  preferred_language: string;
}

interface RoleOption {
  code: string;
  label: string;
}

export function UsersRolesPanel({ token }: { token: string | null }) {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadUsers = useCallback(async (jwt: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/auth/users/`, {
        headers: { Authorization: `Bearer ${jwt}` },
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(
          res.status === 403
            ? "Users & Roles management requires PLATFORM_ADMIN role."
            : `Users API returned ${res.status}.`
        );
      }
      const data = await res.json();
      setUsers(Array.isArray(data.users) ? data.users : []);
      setRoles(Array.isArray(data.available_roles) ? data.available_roles : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadUsers(token);
  }, [token, loadUsers]);

  async function updateUserRole(userId: string, newRole: string) {
    if (!token) return;
    setNotice(null);
    setError(null);
    const res = await fetch(`${API_BASE}/auth/users/${userId}/role/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ role: newRole }),
    });
    if (!res.ok) {
      setError("Could not update user role.");
      return;
    }
    setNotice(`Updated role to ${newRole} (recorded in AuditLog).`);
    await loadUsers(token);
  }

  return (
    <section className="mb-6 rounded-2xl border border-forest/20 bg-white p-6 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-forest" />
          <div>
            <h2 className="text-base font-semibold text-forest">
              Users & RBAC Roles Management
            </h2>
            <p className="text-xs text-charcoal/65">
              Assign <code>ARTISAN</code>, <code>BUYER</code>, <code>CLUSTER_ADMIN</code>,{" "}
              <code>DISTRICT_ADMIN</code>, or <code>PLATFORM_ADMIN</code> roles securely.
            </p>
          </div>
        </div>
        {token && (
          <button
            type="button"
            onClick={() => loadUsers(token)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-forest/20 px-3 py-1.5 text-xs font-medium text-forest hover:bg-sage/50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Reload Users
          </button>
        )}
      </div>

      {!token ? (
        <p className="text-xs text-terracotta">
          Sign in as Platform Admin above to manage users and assign RBAC roles.
        </p>
      ) : (
        <>
          {error && (
            <p className="mb-3 rounded-lg bg-terracotta/10 px-3 py-2 text-xs text-terracotta">
              {error}
            </p>
          )}
          {notice && (
            <p className="mb-3 rounded-lg bg-sage px-3 py-2 text-xs font-medium text-forest">
              {notice}
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-forest/15 text-charcoal/65">
                  <th className="py-2 pr-4">User</th>
                  <th className="py-2 pr-4">Contact</th>
                  <th className="py-2 pr-4">Language</th>
                  <th className="py-2">Assigned Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-forest/10 last:border-0">
                    <td className="py-2.5 pr-4 font-medium text-forest">
                      {u.full_name || "Unnamed User"}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-charcoal/75">
                      {u.email || u.phone_number || u.id}
                    </td>
                    <td className="py-2.5 pr-4 uppercase">{u.preferred_language}</td>
                    <td className="py-2.5">
                      <select
                        value={u.role}
                        onChange={(e) => updateUserRole(u.id, e.target.value)}
                        className="rounded-lg border border-forest/20 bg-ivory/50 px-2.5 py-1 text-xs font-semibold text-forest"
                      >
                        {roles.map((r) => (
                          <option key={r.code} value={r.code}>
                            {r.code}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
