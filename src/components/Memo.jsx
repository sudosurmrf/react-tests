import React, { memo, useMemo, useState } from "react";

const useFlags = () => {
  const [showRole, setShowRole] = useState(true);
  return { showRole, setShowRole };
};
const DataTable = memo(({ columns, rows }) => {


  return (
    <div>
      <strong>colums:</strong> {columns.map(c => c.key).join(", ")}
      <br />
      <table>
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx}>
              {columns.map(c => (
                <td key={c.key}>{String(r[c.key] ?? "")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

const Memo = () => {
  const flags = useFlags();
  const rows = useMemo(
    () => [
      { name: "ari",   email: "ari@ari.com",   role: "admin" },
      { name: "test", email: "test@test", role: "user"  },
    ],
    []
  );
  const columns = useMemo(
    () => [
      { key: "name",  label: "Name"  },
      { key: "email", label: "Email" },
      flags.showRole ? { key: "role", label: "Role" } : null,
    ].filter(Boolean),
    [flags.showRole]
  );

  return (
    <div>
      <h2>useMemo table test</h2>
      <button onClick={() => flags.setShowRole(v => !v)}>
       toggle (show) column (currently {String(flags.showRole)})
      </button>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
};

export default Memo;
