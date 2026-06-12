"use client";

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-white/80">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold">
              S
            </div>
            <span className="font-semibold text-slate-800">
              StudySync
            </span>
          </div>
          <p>
            The student collaboration platform that makes studying social,
            rewarding, and a little addictive.
          </p>
        </div>

        <div className="flex flex-wrap gap-6">
          <div>
            <div className="font-semibold text-slate-700 mb-1">
              Product
            </div>
            <ul className="space-y-0.5">
              <li>Features</li>
              <li>Leaderboards</li>
              <li>Study groups</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-slate-700 mb-1">
              Company
            </div>
            <ul className="space-y-0.5">
              <li>About</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-slate-700 mb-1">
              Legal
            </div>
            <ul className="space-y-0.5">
              <li>Privacy</li>
              <li>Terms</li>
              <li>Security</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} StudySync. All rights reserved.</span>
          <span>Made for students, by students.</span>
        </div>
      </div>
    </footer>
  );
}