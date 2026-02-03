import {
  AlignHorizontalDistributeCenter,
  ChefHat,
  Crown,
  LocateFixed,
  Package,
  Users,
} from "lucide-react";

export type MetricIconType =
  | "chart"
  | "chef"
  | "users"
  | "crown"
  | "align"
  | "locate"
  | "package";

export function MetricItem({
  icon,
  value,
}: {
  icon: MetricIconType;
  value: string;
}) {
  return (
    <div className="flex h-5 items-center gap-0.5 overflow-hidden rounded-[3px] py-0.5">
      <MetricIcon type={icon} />
      <span className="text-xs font-semibold text-typo-active">{value}</span>
    </div>
  );
}

export function MetricItemBordered({
  icon,
  value,
}: {
  icon: MetricIconType;
  value: string;
}) {
  return (
    <div className="flex h-5 items-center gap-0.5 overflow-hidden rounded-[3px] border border-stroke-main p-0.5">
      <MetricIcon type={icon} />
      <span className="text-xs font-semibold text-typo-active">{value}</span>
    </div>
  );
}

export function MetricIcon({ type }: { type: MetricIconType }) {
  const iconClass = "h-4 w-4 text-icon-light";

  switch (type) {
    case "chart":
      return (
        <div className="flex h-4 w-4 items-center justify-center rounded-[5px] border-[1px] border-icon-light text-icon-light">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="8"
            viewBox="0 0 6 6"
            fill="none"
          >
            <path
              d="M0 0.0717039H1.33064V5.99107H0.354391V1.32165H0V0.0717039Z"
              fill="currentColor"
            />
            <path
              d="M3.72946 6C3.39067 6 3.07863 5.89286 2.79334 5.67859C2.5125 5.46431 2.28738 5.13397 2.11799 4.68756C1.94859 4.24115 1.8639 3.67868 1.8639 3.00014C1.8639 2.23827 1.94413 1.64008 2.10461 1.20558C2.26955 0.765124 2.49244 0.452639 2.77328 0.268123C3.05411 0.0836081 3.37284 -0.00567335 3.72946 0.00027903C4.07271 -0.00567335 4.38475 0.101464 4.66559 0.321692C4.94643 0.535968 5.17154 0.86631 5.34094 1.31272C5.51033 1.75317 5.59503 2.31565 5.59503 3.00014C5.59503 3.70844 5.5081 4.28579 5.33425 4.7322C5.16486 5.17266 4.93974 5.49407 4.6589 5.69644C4.37806 5.89881 4.06825 6 3.72946 6ZM3.72278 4.75899C3.94566 4.75899 4.11951 4.68161 4.24433 4.52685C4.36915 4.36615 4.45608 4.1489 4.50511 3.8751C4.5586 3.6013 4.58535 3.29774 4.58535 2.96443C4.58535 2.63706 4.5586 2.34541 4.50511 2.08947C4.45608 1.83353 4.36915 1.63116 4.24433 1.48235C4.11951 1.3276 3.94566 1.25022 3.72278 1.25022C3.50435 1.25022 3.33272 1.3276 3.20791 1.48235C3.08309 1.63711 2.99616 1.84543 2.94713 2.10732C2.89809 2.36922 2.87358 2.66385 2.87358 2.99121C2.87358 3.31858 2.89809 3.61618 2.94713 3.88403C2.99616 4.15187 3.08309 4.36615 3.20791 4.52685C3.33272 4.68161 3.50435 4.75899 3.72278 4.75899Z"
              fill="currentColor"
            />
          </svg>
        </div>
      );
    case "chef":
      return <ChefHat className={iconClass} />;
    case "users":
      return <Users className={iconClass} />;
    case "crown":
      return <Crown className={iconClass} />;
    case "align":
      return <AlignHorizontalDistributeCenter className={iconClass} />;
    case "locate":
      return <LocateFixed className={iconClass} />;
    case "package":
      return <Package className={iconClass} />;
    default:
      return null;
  }
}
