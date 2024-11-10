import PreNextBtn from "@/components/PrevNextBtn";
export default function VideoTypeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {children}
      <PreNextBtn
        prevRouter="/auction"
        nextRouter="/auction/content-category"
      />
    </section>
  );
}
