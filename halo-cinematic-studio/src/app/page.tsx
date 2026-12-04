import { Hero } from "@/components/sections/Hero";
import {
  StudioStory,
  EditorialServices,
  EditorialPortfolio,
  StudioApproach,
} from "@/components/sections/EditorialHome";
import { PageTransition } from "@/components/motion/PageTransition";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "HALO Cinematic Studio | Photography & Cinematography in Nelliady",
  description: "Explore wedding photography, cinematic films and event packages from HALO Cinematic Studio in Nelliady, Sri Lanka.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <PageTransition>
      <div className="home-editorial">
        <Hero />
        <StudioStory />
        <EditorialServices />
        <EditorialPortfolio />
        <StudioApproach />
      </div>
    </PageTransition>
  );
}
