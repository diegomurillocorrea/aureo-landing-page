import Image from "next/image";
import { questions } from "@/lib/content";

export function Questions() {
  return (
    <section
      id="preguntas"
      className="wrap section-y flex flex-wrap gap-x-[88px] gap-y-8"
    >
      <div className="min-w-0 flex-[1_1_300px]">
        <h2 data-reveal className="title mb-7">Lo que todos preguntan</h2>
        <Image
          data-reveal="ticket"
          src="/illustrations/preguntas.svg"
          alt="Personas haciendo preguntas mientras un torogoz las escucha"
          width={468}
          height={480}
          className="h-auto w-full max-w-[370px]"
        />
      </div>
      <div className="min-w-0 flex-[2_1_460px] max-sm:basis-full">
        {questions.map(({ question, answer }) => (
          <div key={question} data-reveal className="border-t border-[#c9cfc9] py-6">
            <h3 className="mb-2 text-xl leading-[1.3] font-bold">{question}</h3>
            <p className="copy text-[17px] text-gris">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
