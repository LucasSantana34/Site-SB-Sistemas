type BrandProps = { label?: string };

export default function Brand({ label }: BrandProps) {
  return (
    <a className="brand" href="#inicio" aria-label={label}>
      <span className="logo" aria-hidden="true"><span /></span>
      <span className="brand-txt"><strong>SB</strong> Sistemas</span>
    </a>
  );
}
