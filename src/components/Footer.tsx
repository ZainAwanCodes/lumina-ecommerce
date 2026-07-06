import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 px-6 pt-20 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 pb-16 md:grid-cols-4">
          <div className="col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                <Sparkles className="size-4" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">Lumina</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Design-led objects for the modern home. We believe in pieces that grow more
              beautiful with age.
            </p>
          </div>
          {[
            { title: "Shop", links: ["Latest", "Archive", "Curated Sets", "Gift Cards"] },
            { title: "Studio", links: ["Philosophy", "Craftsmanship", "Journal", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                {col.title}
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-brand-primary">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/60 pt-8 text-xs text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Lumina Studio. Crafted with care.</p>
          <p className="uppercase tracking-widest">Designed in Copenhagen</p>
        </div>
      </div>
    </footer>
  );
}