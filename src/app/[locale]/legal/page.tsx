import { redirect } from "@/i18n/navigation";
import { links } from "@/lib/links";

/** There is no overview in the design: the section opens on its first document. */
export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect({ href: links.terms, locale });
}
