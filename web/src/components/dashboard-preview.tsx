const rows = [
  { id: "1", email: "ada@example.com", status: "active" },
  { id: "2", email: "sam@example.com", status: "invited" },
  { id: "3", email: "nia@example.com", status: "active" },
];

export function DashboardPreview() {
  return (
    <figure className="hero-preview w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-border bg-surface">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <span className="inline-flex items-center gap-2 text-sm text-muted">
          <span className="size-2 rounded-full bg-success" aria-hidden="true" />
          users
        </span>
        <span className="rounded-full border border-border bg-surface-raised px-2.5 py-1 text-xs font-medium text-text">
          Example data
        </span>
      </figcaption>
      <div className="grid grid-cols-1 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
        <ul className="flex min-w-0 gap-2 overflow-x-auto border-b border-border p-3 text-sm sm:flex-col sm:border-r sm:border-b-0">
          <li className="rounded-lg bg-background px-3 py-2 text-text">users</li>
          <li className="rounded-lg px-3 py-2 text-muted">orders</li>
          <li className="rounded-lg px-3 py-2 text-muted">files</li>
        </ul>
        <div className="min-w-0 p-3">
          <pre className="overflow-x-auto rounded-lg bg-background px-3 py-2 text-xs text-muted whitespace-pre-wrap">
            <code>select id, email, status from users limit 3;</code>
          </pre>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm">
              <caption className="sr-only">Example rows from a users table</caption>
              <thead className="text-muted">
                <tr>
                  <th scope="col" className="px-2 py-2 font-medium">
                    id
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    email
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    status
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    <td className="px-2 py-2 text-text">{row.id}</td>
                    <td className="px-2 py-2 break-all text-text">{row.email}</td>
                    <td className="px-2 py-2">
                      <span
                        className={
                          row.status === "active" ? "text-success" : "text-muted"
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </figure>
  );
}
