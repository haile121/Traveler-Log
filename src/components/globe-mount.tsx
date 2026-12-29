"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("@/components/globe"), {
  ssr: false,
  loading: () => <div className="globe-fallback" aria-hidden="true" />,
});

export default function GlobeMount() {
  return <Globe />;
}
