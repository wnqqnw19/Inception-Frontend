import Header from "@/components/nav/header";
import LandingFooter from "@/components/nav/footer/landing-footer";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-full">
      <Header isLoggIn={false} />
      {children}
      <LandingFooter />
    </section>
  );
}
