import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { BackgroundBeams } from "@/components/ui/background-beams";

export const metadata: Metadata = { title: "Contact" };

const Page = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black py-12 pt-36">
      <h1 className="relative z-10 bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-4xl lg:text-6xl font-bold mb-8 pb-2 text-center">
        Contact Us
      </h1>
      <p className="relative z-10 text-white text-center text-lg max-w-md mx-auto px-6">
        A sample form. It checks what you type, but does not send it.
      </p>
      <ContactForm />
      <BackgroundBeams />
    </main>
  );
};

export default Page;
