import type React from "react";

export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto" style={{ fontFamily: "rx100" }}>
      {children}
    </div>
  );
}
