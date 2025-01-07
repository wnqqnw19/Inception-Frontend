import faqItems from "@/data/faq-items";
import FAQAccordition from "@/components/ui/FAQAccordition";

const FAQPage = () => {
  return (
    <div className="bg-[#FFFEF5] mx-auto mt-[100px]">
      <section className="flex flex-col md:flex-row h-auto md:h-[810px] bg-[#FFFEF5] pt-11 sm:pt-20 pb-10 sm:pb-0">
        <div className="flex flex-col mx-auto gap-11 sm:gap-[65px]">
          <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#010101] text-center">
            Frequently asked questions
          </p>
          <FAQAccordition items={faqItems} />{" "}
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
