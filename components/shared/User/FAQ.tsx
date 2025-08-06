import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQSection() {
  const faqs = [
    {
      question: "What is Palladium?",
      answer:
        "Palladium is a multi-industry blog platform where users can read, post, comment, and interact with content across a wide range of fields. It fosters a dynamic environment where users can engage with blogs through likes, dislikes, hashtags, and shared links.",
    },
    {
      question: "What features make Palladium different from a typical blog website?",
      answer:
        "Unlike traditional blogs, Palladium integrates social interaction features like user-created communities, direct communication between users, and the ability to form interest-based groups. It encourages both content consumption and collaboration across industries.",
    },
    {
      question: "Can users contribute their own content to Palladium?",
      answer:
        "Yes, users can create and publish their own blog posts, comment on others' content, and include hashtags or links. They can also express opinions with likes/dislikes and initiate discussions in shared interest groups.",
    },
    {
      question: "How does Palladium help users connect with others in their field?",
      answer:
        "Palladium allows users to form or join communities based on shared interests or industries. Within these groups, members can share knowledge, showcase their work, discuss trends, and network directly with others.",
    },
    {
      question: "What types of content are supported on Palladium?",
      answer:
        "Palladium supports written blog posts enriched with hashtags and external links. Users can post articles, tutorials, industry news, personal insights, and more — making it a flexible platform for a wide range of content types.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Got questions?
            <br />
            {"We've got"} <em className="italic text-gray-600 dark:text-gray-400">answers</em>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 dark:border-gray-700 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="text-lg font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-gray-600 dark:text-gray-400">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
