import { ArrowUpRight, UserMinus } from "lucide-react";
import Image from "next/image";

import { VerifiedBadge } from "@/components/icons";

// Demo images
const ALOH_AVATAR = "/tabs/items/AlohAvatar.webp";
const BOLD_AVATAR = "/tabs/items/BoldAvatar.webp";
const POST_IMAGE = "/tabs/items/image.webp";

export default function TrackingTwitterDemo() {
  return (
    <div className="flex flex-col w-[330px] md:w-[427px] items-start overflow-hidden rounded-[5px] border border-special-case-stroke glow-special-case h-[260px] bg-base-2-20 p-3 font-ibm-plex">
      <div className="flex w-full flex-col gap-3 overflow-hidden rounded-[5px]">
        {/* Repost Header */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Account */}
            <div className="flex items-center gap-1">
              {/* Avatar */}
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-base-1">
                <Image
                  src={ALOH_AVATAR}
                  alt="Aloh"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-center text-sm font-semibold text-typo-active">
                  Aloh
                </span>
                <VerifiedBadge className="h-3 w-3" />
              </div>
              <span className="text-center text-xs text-typo-kicker">
                @alohquant
              </span>
            </div>
            <span className="text-center text-xs text-typo-kicker">1m</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button className="rounded-[5px] p-1">
              <UserMinus className="h-4 w-4 text-icon-light" />
            </button>
            <button className="rounded-[5px] p-1">
              <ArrowUpRight className="h-4 w-4 text-icon-light" />
            </button>
          </div>
        </div>

        {/* Original Post */}
        <div className="flex w-full flex-col gap-3 overflow-hidden rounded-[5px] border border-stroke-main bg-section-fill-2 p-3">
          {/* Post Header */}
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center gap-1">
                {/* Avatar */}
                <div className="relative h-10 w-10 overflow-hidden rounded-full bg-base-1">
                  <Image
                    src={BOLD_AVATAR}
                    alt="Bold"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-center text-sm font-semibold text-typo-active">
                    Bold
                  </span>
                  <VerifiedBadge className="h-3 w-3" />
                </div>
                <span className="text-center text-xs text-typo-kicker">
                  @boldleonidas
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <button className="rounded-[5px] p-1">
                <UserMinus className="h-4 w-4 text-icon-light" />
              </button>
              <button className="rounded-[5px] p-1">
                <ArrowUpRight className="h-4 w-4 text-icon-light" />
              </button>
            </div>
          </div>

          {/* Post Image */}
          <div className="relative h-[200px] w-full overflow-hidden">
            <Image
              src={POST_IMAGE}
              alt="Post content"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
