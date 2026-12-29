import type { CSSProperties } from "react";
import { fees } from "@/lib/content";

export function Fees() {
  return (
    <section id="comision" className="bg-white">
      <div className="wrap section-y flex flex-wrap items-center gap-x-[88px] gap-y-12">
        <div className="min-w-0 flex-[1_1_380px] max-sm:basis-full">
          <h2 data-reveal className="title mb-5">La comisión depende de cuánto pagas</h2>
          <p data-reveal className="copy mb-8 max-w-[28em] text-gris">
            Recibo pequeño, comisión pequeña. Y siempre sabes el total antes de
            pagar.
          </p>
          <dl data-reveal="ticket" className="max-w-[400px] rounded-[22px] bg-ambar px-7 py-6 text-lg leading-7 tabular-nums">
            <div className="flex justify-between gap-4">
              <dt>Recibo de luz</dt>
              <dd className="font-bold">$35.00</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Comisión</dt>
              <dd className="font-bold">$1.00</dd>
            </div>
            <div className="mt-3 flex justify-between gap-4 border-t-2 border-tinta pt-3 text-[22px] font-bold">
              <dt>Pagas en total</dt>
              <dd>$36.00</dd>
            </div>
          </dl>
        </div>
        <div className="min-w-0 flex-[1.2_1_420px] max-sm:basis-full">
          <table className="w-full tabular-nums">
            <thead>
              <tr className="border-b-2 border-tinta text-base text-gris">
                <th scope="col" className="pb-3 text-left font-semibold">
                  Si tu recibo es
                </th>
                <th scope="col" className="pb-3 text-right font-semibold">
                  La comisión es
                </th>
              </tr>
            </thead>
            <tbody data-reveal="list">
              {fees.map(({ amount, fee }, index) => (
                <tr
                  key={amount}
                  style={{ "--i": index * 2 } as CSSProperties}
                  className="border-b border-bruma"
                >
                  <th
                    scope="row"
                    className="py-[17px] text-left text-[clamp(17px,1.5vw,20px)] leading-[1.3] font-semibold"
                  >
                    {amount}
                  </th>
                  <td className="py-[17px] text-right text-[30px] leading-9 font-bold tracking-[-0.02em]">
                    {fee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p data-reveal className="copy mt-5 font-semibold">
            De ahí en adelante, $1 más por cada $50.
          </p>
        </div>
      </div>
    </section>
  );
}
