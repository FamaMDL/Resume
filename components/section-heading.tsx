type SectionHeadingProps = { number: string; eyebrow: string; title: string };

export default function SectionHeading({ number, eyebrow, title }: SectionHeadingProps) {
  return <div className="mb-14 sm:mb-16">
    <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
    <h2 className="section-title">{title}</h2>
  </div>;
}
