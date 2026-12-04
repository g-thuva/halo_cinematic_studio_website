import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { PackagesPreview } from "@/components/sections/PackagesPreview";
import { PhotosPreview } from "@/components/sections/PhotosPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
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
      <Hero />
      <AboutPreview />
      <PackagesPreview />
      <PhotosPreview />
      <ContactCTA />
    </PageTransition>
  );
}
