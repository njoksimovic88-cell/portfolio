type ClientMarqueeProps = {
  label: string;
  items: string[];
};

/**
 * Beskonačna traka imena (obrazac iz 21st „Logo Marquee": dupliran red,
 * izbledele ivice, usporava na hover) — čist CSS, bez novih zavisnosti.
 * Pod „smanji pokrete" traka stoji i prelama se u redove.
 */
export default function ClientMarquee({ label, items }: ClientMarqueeProps) {
  return (
    <section className="client-marquee" aria-label={label}>
      <div className="page-wrap client-marquee__inner">
        <p className="eyebrow client-marquee__label">{label}</p>
        <div className="client-marquee__viewport">
          <ul className="client-marquee__track">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {items.map((item) => (
              <li key={`${item}-dup`} aria-hidden="true">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
