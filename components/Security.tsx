import { SectionTitle } from "./SectionTitle";

const ITEMS = [
  {
    title: "Held at a licensed EU bank",
    text: "Your money sits in a regulated partner bank, kept separate from Kova's own funds.",
  },
  {
    title: "Two-factor on every transfer",
    text: "Logins and payments are encrypted and confirmed on your phone.",
  },
  {
    title: "Freeze your card in one tap",
    text: "Lock it from the app the moment you lose it, and unlock it just as fast.",
  },
];

export function Security() {
  return (
    <section id="security">
      <div className="page-container flex flex-wrap gap-16 py-[72px] min-[760px]:py-28">
        <SectionTitle className="max-w-[11ch] flex-[1_1_320px]">
          Safe like a bank. Simple like an app.
        </SectionTitle>
        <ul className="min-w-0 flex-[1_1_520px] divide-y divide-ink/12 rounded-3xl border border-line bg-white px-8 py-2">
          {ITEMS.map((item) => (
            <li key={item.title} className="py-6">
              <h3 className="text-[21px] leading-tight font-bold">
                {item.title}
              </h3>
              <p className="mt-1.5 leading-normal text-slate">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
