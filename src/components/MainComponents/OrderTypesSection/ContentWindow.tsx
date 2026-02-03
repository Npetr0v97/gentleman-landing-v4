import { CornerDecoration } from "@/components/shared";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

import type { Tab } from "./Navigation";
import {
  Analytics,
  CopyTrading,
  GranularTrading,
  ProOrderTypes,
  TokenDiscovery,
  Tracking,
} from "./tabs";

interface ContentWindowProps {
  selectedTab: Tab;
  backgroundImage?: string;
}

const TAB_COMPONENTS: Record<Tab, React.ComponentType> = {
  "PRO Order Types": ProOrderTypes,
  "Granular Trading": GranularTrading,
  "Token Discovery": TokenDiscovery,
  Tracking: Tracking,
  "Copy Trading": CopyTrading,
  Analytics: Analytics,
};

export default function ContentWindow({
  selectedTab,
  backgroundImage,
}: ContentWindowProps) {
  const TabContent = TAB_COMPONENTS[selectedTab];

  return (
    <div className="relative flex h-[660px] items-center justify-center">
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
        bold
      />

      <div
        className="gradient-app-background mx-5 h-[620px] w-full rounded-[10px] border border-stroke-main"
        style={
          backgroundImage
            ? { backgroundImage: `url(${backgroundImage})` }
            : undefined
        }
      >
        <TabContent />
      </div>
    </div>
  );
}
