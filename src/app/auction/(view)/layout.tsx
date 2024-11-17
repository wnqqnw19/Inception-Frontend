import ViewFooter from "@/components/nav/footer/view-footer";
import Header from "@/components/nav/header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {" "}
      <Header isLoggIn={true} />
      {children}
      <ViewFooter />
    </section>
  );
}
