import { CLUB_INFO } from '../data/gymData';

export function Footer() {
  return (
    <footer className="bg-[#09090B] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#F4F4F0]"
          >
            Safari Gym
          </a>
          <p className="mt-1.5 text-xs text-zinc-400">
            {CLUB_INFO.address} <span aria-hidden="true">·</span> {CLUB_INFO.phoneDisplay}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a href="#facilities" className="hover:text-[#F4F4F0] transition-colors">
            Facilities
          </a>
          <a href="#memberships" className="hover:text-[#F4F4F0] transition-colors">
            Memberships
          </a>
          <a href="#coaching" className="hover:text-[#F4F4F0] transition-colors">
            Coaching
          </a>
          <a href="#supplements" className="hover:text-[#F4F4F0] transition-colors">
            Supplements
          </a>
          <a href="#location" className="hover:text-[#F4F4F0] transition-colors">
            Location
          </a>
        </nav>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} {CLUB_INFO.name}. Rawalpindi, Pakistan.
        </p>
      </div>
    </footer>
  );
}
