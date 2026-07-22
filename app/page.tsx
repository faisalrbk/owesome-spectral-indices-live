"use client";

import { useEffect, useState } from "react";
import "@esri/calcite-components/components/calcite-shell";
import "@esri/calcite-components/components/calcite-button";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <calcite-shell>
      <calcite-button>Submit</calcite-button>
    </calcite-shell>
  );
}
