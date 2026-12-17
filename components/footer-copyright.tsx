"use client";

import { useEffect, useState } from "react";

/**
 * Tahun copyright — pakai client component supaya Next.js 15 prerender
 * tidak error karena `new Date()` dinilai non-deterministic saat SSR.
 */
export function FooterCopyright() {
  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <p>
      © {year ?? ""} PT Rumah Sakit Pluit. Hak cipta dilindungi.
    </p>
  );
}
