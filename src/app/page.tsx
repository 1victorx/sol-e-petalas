import { SiteHeader } from "@/components/layout/site-header";
import { HomeExperience } from "@/features/home/home-experience";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <HomeExperience />
      </main>
    </>
  );
}
