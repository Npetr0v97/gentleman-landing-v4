"use client";

import { useState } from "react";

import ContentWindow from "./ContentWindow";
import Navigation, { type Tab } from "./Navigation";

export default function OrderTypesSection() {
  const [selectedTab, setSelectedTab] = useState<Tab>("PRO Order Types");

  return (
    <section className="flex flex-col gap-8 px-3 md:px-8 py-8 lg:px-[60px]">
      <Navigation selectedTab={selectedTab} onTabChange={setSelectedTab} />
      <ContentWindow selectedTab={selectedTab} />
    </section>
  );
}

export { ContentWindow, Navigation };
