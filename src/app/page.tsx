import BackgroundDots from "@/components/BackgroundDots";
import DarkModeToggle from "@/components/DarkModeToggle";
import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center bg-gradient-to-br from-sky-50 via-white to-blue-50 px-6 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <BackgroundDots />
      <DarkModeToggle />
      <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/60 bg-white/70 p-10 shadow-xl shadow-sky-500/10 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
        <Profile />
        <LinkList />
      </div>
    </main>
  );
}
