import { site } from "@/lib/data";

export default function Footer() {
  const links = [
    { label: "GitHub", href: site.github, external: true },
    { label: "LinkedIn", href: site.linkedin, external: true },
    { label: "Email", href: `mailto:${site.email}` },
  ];
  return (
    <footer className="border-t border-line py-10">
      <div className="container-grid items-end gap-y-6">
        <div className="col-span-4 md:col-span-4">
          <p className="text-[15px] font-semibold">{site.name}</p>
          <p className="text-[15px] text-muted-strong">{site.role}</p>
        </div>
        <ul className="col-span-4 flex gap-6 text-[15px] md:col-span-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link-underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="col-span-4 text-sm text-muted-strong md:col-span-4 md:text-right">
          &copy; 2026 {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
