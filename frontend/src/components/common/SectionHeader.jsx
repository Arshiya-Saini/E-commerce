const SectionHeader = ({ eyebrow, title, description, action }) => (
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase text-violet dark:text-mint">{eyebrow}</p>
      )}
      <h2 className="font-display text-2xl font-extrabold text-ink dark:text-white md:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
    {action}
  </div>
);

export default SectionHeader;
