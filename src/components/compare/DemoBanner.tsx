import { Banner } from "@/components/ui/Banner";
import { compare } from "@/content/compare";
import { DemoButton } from "./DemoButton";

export function DemoBanner() {
  return (
    <Banner title={compare.banner.title} text={compare.banner.text}>
      <DemoButton location="cta_banner" variant="light" />
    </Banner>
  );
}
