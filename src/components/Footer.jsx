import { footerLinks, socialLinks } from '../data/content'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 px-4 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:-translate-y-0.5 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <item.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
