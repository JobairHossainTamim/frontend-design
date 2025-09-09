import PreTitle from "./(about)/PreTitle";
import FaqItems from "./(faq)/FaqItems";

const faqItemsData = [
  {
    title: "How long does it take to get my order?",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    title: "Did I need permits for my project",
    description:
      "Timeline for permits can vary depending on the type of project and the location. It is best to check with your local building department for specific requirements and timelines.",
  },
  {
    title: "What material is used for the project?",
    description:
      "The materials used for a project can vary widely depending on the type of project and the specific requirements. Common materials include wood, metal, concrete, and various types of finishes. It is best to consult with your project manager or designer for specific material recommendations.",
  },
  {
    title: "How much all this will cost?",
    description:
      "The cost of a project can vary widely depending on the type of project, the materials used, and the specific requirements. It is best to consult with your project manager or designer for a detailed estimate.",
  },
];

const faqItemsVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.1, duration: 0.3 },
  }),
};

const Faq = () => {
  return (
    <section className="pt-16 xl:pt-32px">
      <div className="container mx-auto">
        {/* text */}
        <div className="text-center">
          <PreTitle text={"FAQ"} center></PreTitle>
          <h2 className="h2 mb-3">Got Questions? We're here to help!</h2>
          <p className="mb-11 max-w-[480px] mx-auto">
            From project timelines to material choices, we've got you covered.
          </p>
        </div>
        {/* faq Items*/}
        <ul className="w-full flex flex-col">
          {faqItemsData.map((item, index) => (
            <li key={index}>
              <FaqItems title={item.title} description={item.description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
