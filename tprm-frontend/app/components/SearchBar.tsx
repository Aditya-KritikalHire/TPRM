"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  containerStyle?: React.CSSProperties;
};

// Lightweight search input used across list pages.
export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  label = "Search",
  containerStyle = {},
}: SearchBarProps) {
  return (
    <div
      className="field"
      style={{ minWidth: 420, flex: "1 1 420px", ...(containerStyle || {}) }}
    >
      <label style={{ fontWeight: 700 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            paddingRight: 96,
            paddingLeft: 16,
            height: 48,
            fontSize: 14,
            borderRadius: 16,
            border: "1px solid #e5e7eb",
            background: "#f9fafb",
            width: "100%",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 2px rgba(15,23,42,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            gap: 6,
            alignItems: "center",
          }}
        >
          <span className="muted" style={{ fontSize: 12, whiteSpace: "nowrap" }}>
            Search
          </span>
          {value ? (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onChange("")}
              style={{ padding: "6px 8px", fontSize: 12 }}
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
