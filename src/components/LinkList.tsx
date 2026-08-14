import { links } from "@/lib/profile";

export default function LinkList() {
  return (
    <ul className="mt-8 flex w-full flex-col gap-3">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={`/api/click/${link.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-sky-400"
          >
            {link.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
