import { profile } from "@/lib/profile";

export default function Profile() {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12"
          aria-hidden="true"
        >
          <path d="M12 12c2.71 0 4.9-2.19 4.9-4.9S14.71 2.2 12 2.2 7.1 4.39 7.1 7.1 9.29 12 12 12zm0 2.45c-3.27 0-9.8 1.64-9.8 4.9v2.45h19.6v-2.45c0-3.26-6.53-4.9-9.8-4.9z" />
        </svg>
      </div>
      <h1 className="mb-1.5 text-xl font-bold text-slate-900 dark:text-slate-50">
        {profile.name}
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {profile.intro}
      </p>
    </div>
  );
}
