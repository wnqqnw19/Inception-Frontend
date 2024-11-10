import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";

export default function VideoTypeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* <Header />
      <ProgressBar progress={20} /> */}
      {children}
    </section>
  );
}
