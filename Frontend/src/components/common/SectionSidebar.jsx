const SectionSidebar = () => {
  return (
    <aside className="w-72 shrink-0 hidden lg:block">
      <nav className="fixed top-24 space-y-1">
        <p className="px-4 mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Sections
        </p>

        <a
          href="#user-details"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
         transition-colors hover:bg-slate-200 group"
        >
          <span
            className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-100
         text-sm group-hover:bg-white"
          >
            A
          </span>
          <p className="text-lg">user-details</p>
        </a>

        <a
          href="#pre-event"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
         transition-colors hover:bg-slate-200 group"
        >
          <span
            className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-100
         text-sm group-hover:bg-white"
          >
            B
          </span>
          <p className="text-lg">Pre-Event Phase</p>
        </a>

        <a
          href="#onsite-execution"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
         transition-colors hover:bg-slate-200 group"
        >
          <span
            className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-100
         text-sm group-hover:bg-white"
          >
            C
          </span>
          <p className="text-lg">Onsite Execution</p>
        </a>

        <a
          href="#post-event"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
         transition-colors hover:bg-slate-200 group"
        >
          <span
            className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-100
         text-sm group-hover:bg-white"
          >
            D
          </span>
          <p className="text-lg">Post-Event & Overall</p>
        </a>

        <a
          href="#open-feedback"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
         transition-colors hover:bg-slate-200 group"
        >
          <span
            className="w-6 h-6 flex items-center justify-center rounded-full bg-slate-100
         text-sm group-hover:bg-white"
          >
            E
          </span>
          <p className="text-lg">Open Feedback</p>
        </a>
      </nav>
    </aside>
  );
};

export default SectionSidebar;