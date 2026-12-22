export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-[#D47D80]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-medium leading-tight text-[#40302D] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-7 text-[#8A7770] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
