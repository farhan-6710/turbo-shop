import { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { brand } from "@/constants/brand";
import { cn } from "@/lib/utils";

const ICONS: Record<string, { icon: IconType; label: string }> = {
  facebook: { icon: FaFacebookF, label: "Facebook" },
  instagram: { icon: FaInstagram, label: "Instagram" },
  x: { icon: FaXTwitter, label: "X" },
  youtube: { icon: FaYoutube, label: "YouTube" },
};

const VARIANTS = {
  footer:
    "size-10 rounded-xl border border-gray-200 bg-whiteTwo text-blackTwo hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-whiteOne dark:border-neutral-800 dark:bg-blackTwo dark:text-whiteOne dark:hover:border-primary dark:hover:bg-primary",
  bar: "size-6 rounded-md text-whiteOne hover:bg-whiteOne/20",
} as const;

interface SocialLinksProps {
  variant?: keyof typeof VARIANTS;
  className?: string;
}

/** Icon links for every network in `brand.social`; networks without a URL are not shown. */
const SocialLinks = ({ variant = "footer", className }: SocialLinksProps) => {
  const links = Object.entries(brand.social).filter(([network, url]) => url && ICONS[network]);

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(([network, url]) => {
        const { icon: Icon, label } = ICONS[network];
        return (
          <li key={network}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.name} on ${label}`}
              className={cn("grid place-items-center transition duration-200", VARIANTS[variant])}
            >
              <Icon className="size-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default SocialLinks;
