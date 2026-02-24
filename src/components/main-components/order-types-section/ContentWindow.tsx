import { CornerDecoration } from "@/components/shared";
import { TAB_BACKGROUNDS, TAB_COMPONENTS } from "@/constants";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

import type { Tab } from "./Navigation";

interface ContentWindowProps {
  selectedTab: Tab;
}

export default function ContentWindow({ selectedTab }: ContentWindowProps) {
  const TabContent = TAB_COMPONENTS[selectedTab];
  const backgroundImage = TAB_BACKGROUNDS[selectedTab];

  return (
    <div className="relative flex h-[660px] items-center justify-center">
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
        bold
      />

      <div
        className="mx-1 md:mx-5 h-[620px] w-full overflow-hidden rounded-[10px] border border-stroke-main bg-cover bg-center md:bg-left-top bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <TabContent />
      </div>
    </div>
  );
}
