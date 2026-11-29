import { SHOWCASE_PROJECTS } from "@/content/showcase";
import { RealisationsList } from "./RealisationsList";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Réalisations",
  description:
    "Les projets DamCompany : sites internet, applications, IA et portfolios livrés pour nos clients.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <main id="main" className="v-rea">
      <div className="v-container">
        <h1 className="v-sr">Nos réalisations</h1>
        <RealisationsList projects={SHOWCASE_PROJECTS} />
      </div>
    </main>
  );
}
