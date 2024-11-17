import LandingFooter from "@/components/nav/footer/landing-footer";
import Header from "@/components/nav/header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {" "}
      <Header isLoggIn={false} />
      {children}
      <LandingFooter />
    </section>
  );
}
