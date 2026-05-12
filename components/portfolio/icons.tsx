import { IconName } from "@/data/portfolio";

type IconProps = {
  className?: string;
};

function BaseIcon({
  className,
  children,
  viewBox = "0 0 24 24",
}: IconProps & { children: React.ReactNode; viewBox?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox={viewBox}
    >
      {children}
    </svg>
  );
}

export function PortfolioIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  switch (name) {
    case "react":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="1.7" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
          />
        </BaseIcon>
      );
    case "nextjs":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 8v8" />
          <path d="M9 8l6 8" />
          <path d="M15 16V8" />
        </BaseIcon>
      );
    case "flutter":
      return (
        <BaseIcon className={className}>
          <path d="M7 16.5 12.5 11 16 14.5 10.5 20z" />
          <path d="M7 10.5 12.5 5 16 8.5 10.5 14z" />
          <path d="m10.5 14 2-2 5.5 5.5h-4.5z" />
        </BaseIcon>
      );
    case "nodejs":
      return (
        <BaseIcon className={className}>
          <path d="m12 3.5 7 4v9l-7 4-7-4v-9z" />
          <path d="M9.5 9.5v5" />
          <path d="m9.5 9.5 5 5" />
          <path d="M14.5 9.5v5" />
        </BaseIcon>
      );
    case "firebase":
      return (
        <BaseIcon className={className}>
          <path d="m10 3 4 4-6 14 8-9 2 2-4-11z" />
        </BaseIcon>
      );
    case "mongodb":
      return (
        <BaseIcon className={className}>
          <path d="M12 3c2.6 2.4 4 5.4 4 8.6 0 4-1.9 7-4 9.4-2.1-2.4-4-5.4-4-9.4C8 8.4 9.4 5.4 12 3Z" />
          <path d="M12 6v12" />
        </BaseIcon>
      );
    case "tailwind":
      return (
        <BaseIcon className={className}>
          <path d="M7 10.5c1.2-2 2.7-2.8 4.5-2.5 1.1.2 1.9.9 2.6 1.8.8 1 1.4 1.8 2.8 2 1 .2 2-.1 3.1-.8-1.2 2-2.7 2.8-4.5 2.5-1.1-.2-1.9-.9-2.6-1.8-.8-1-1.4-1.8-2.8-2-1-.2-2 .1-3.1.8Z" />
          <path d="M4 15.5c1.2-2 2.7-2.8 4.5-2.5 1.1.2 1.9.9 2.6 1.8.8 1 1.4 1.8 2.8 2 1 .2 2-.1 3.1-.8-1.2 2-2.7 2.8-4.5 2.5-1.1-.2-1.9-.9-2.6-1.8-.8-1-1.4-1.8-2.8-2-1-.2-2 .1-3.1.8Z" />
        </BaseIcon>
      );
    case "api":
      return (
        <BaseIcon className={className}>
          <path d="M5 8h14" />
          <path d="M5 16h14" />
          <path d="M8 5v14" />
          <path d="M16 5v14" />
        </BaseIcon>
      );
    case "mail":
      return (
        <BaseIcon className={className}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="m4 8 8 6 8-6" />
        </BaseIcon>
      );
    case "github":
      return (
        <BaseIcon className={className}>
          <path d="M9 18c-4 1.2-4-2-6-2" />
          <path d="M15 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.6-1.3 5.6-5.8A4.5 4.5 0 0 0 18.5 6 4.2 4.2 0 0 0 18.4 3s-1.1-.4-3.4 1.3a11.8 11.8 0 0 0-6 0C6.7 2.6 5.6 3 5.6 3a4.2 4.2 0 0 0-.1 3A4.5 4.5 0 0 0 4.2 9.8c0 4.5 2.9 5.5 5.6 5.8A2.8 2.8 0 0 0 9 17.8V21" />
        </BaseIcon>
      );
    case "linkedin":
      return (
        <BaseIcon className={className}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 10v6" />
          <path d="M8 8h.01" />
          <path d="M12 16v-3.2a1.8 1.8 0 0 1 3.6 0V16" />
          <path d="M12 10v6" />
        </BaseIcon>
      );
    default:
      return null;
  }
}
