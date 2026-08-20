import { SiteHeader } from "@/components/navigation/SiteHeader";
import { RuntimeRail } from "@/components/navigation/RuntimeRail";
import { Hero } from "@/components/sections/Hero";
import { Thesis } from "@/components/sections/Thesis";
import { Layers } from "@/components/sections/Layers";
import { Architecture } from "@/components/sections/Architecture";
import { Principles } from "@/components/sections/Principles";
import { OpenDevelopment } from "@/components/sections/OpenDevelopment";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <RuntimeRail />
      <main id="main">
        <Hero />
        <Thesis />
        <Layers />
        <Architecture />
        <Principles />
        <OpenDevelopment />
      </main>
      <SiteFooter />
    </>
  );
}
