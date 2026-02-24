"use client";

import { useState } from "react";

import { FadeIn } from "@/components/shared";

import ContentWindow from "./ContentWindow";
import Navigation, { type Tab } from "./Navigation";

export default function OrderTypesSection() {
  const [selectedTab, setSelectedTab] = useState<Tab>("PRO Order Types");

  return (
    <section className="flex flex-col gap-8 px-3 md:px-8 py-8 lg:px-[60px]">
      <Navigation selectedTab={selectedTab} onTabChange={setSelectedTab} />
      <FadeIn delay={0}>
        <ContentWindow selectedTab={selectedTab} />
      </FadeIn>
    </section>
  );
}

export { ContentWindow, Navigation };
