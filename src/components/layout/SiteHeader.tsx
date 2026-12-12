"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav, site } from "@/content/site";
import { getLenis, goToChapter } from "@/lib/navigation";
import { introMessage, whatsappHref } from "@/lib/whatsapp";
import { useStory } from "@/story/store";
import { Logo } from "@/components/brand/Logo";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { Button } from "@/components/ui/Button";
import { ChapterLink } from "@/components/ui/ChapterLink";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { SoundToggle } from "./SoundToggle";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = useStory("active");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Flowing content scrolls under the header: give it a backing there.
  // (The pinned chapters of the home story keep it clear: their stages are laid out around it.)
  const overFlow = active === "stack" || active === "usecases" || active === "studio";
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    if (onHome) {
      if (overFlow) header.dataset.solid = "";
      else delete header.dataset.solid;
      return;
    }
    const onScroll = () => {
      if (window.scrollY > 12) header.dataset.solid = "";
      else delete header.dataset.solid;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome, overFlow]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (menuOpen && !menu.open) menu.showModal();
    if (!menuOpen && menu.open) menu.close();
    if (!menuOpen) return;
    // A modal dialog doesn't stop the page behind it from scrolling: hold it while the menu is open.
    const root = document.documentElement;
    root.classList.add("menu-open");
    getLenis()?.stop();
    return () => {
      root.classList.remove("menu-open");
      getLenis()?.start();
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={styles.header}>
      <Link
        href="/"
        className={styles.brand}
        aria-label={`${site.name} — back to the start`}
        onClick={(e) => {
          if (!onHome) return;
          e.preventDefault();
          void goToChapter("float");
        }}
      >
        <Logo />
      </Link>

      <nav aria-label="Primary" className={styles.nav}>
        <ul role="list">
          {primaryNav.map((item) => {
            const current = onHome
              ? active === item.chapter
              : !!item.page && (pathname === item.page || pathname.startsWith(`${item.page}/`));
            return (
              <li key={item.chapter}>
                <ChapterLink chapter={item.chapter} page={item.page} className={styles.navLink} current={current}>
                  {item.label}
                </ChapterLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.actions}>
        <span className={styles.sound}>
          <SoundToggle />
        </span>
        <Button href={whatsappHref(introMessage())} external size="sm" icon={<ArrowUpRight size={15} />} className={styles.cta}>
          <span className={styles.ctaLong}>Discuss a project</span>
          <span className={styles.ctaShort}>Let&apos;s talk</span>
        </Button>
        {/* Compact screens: an icon beside the menu button, in the same spot as in the open menu. */}
        <span className={styles.soundCompact}>
          <SoundToggle variant="icon" />
        </span>
        <button
          type="button"
          className={styles.menuButton}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon size={22} />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      <dialog ref={menuRef} className={styles.menu} aria-label="Menu" onClose={() => setMenuOpen(false)} data-lenis-prevent>
        <div className={styles.menuInner}>
          <div className={styles.menuBar}>
            <Logo />
            <div className={styles.menuBarActions}>
              <SoundToggle variant="icon" />
              <button type="button" className={styles.menuClose} onClick={() => setMenuOpen(false)}>
                <CloseIcon size={22} />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
          </div>
          <nav aria-label="Menu">
            <ol role="list" className={styles.menuNav}>
              {primaryNav.map((item) => (
                <li key={item.chapter}>
                  <ChapterLink
                    chapter={item.chapter}
                    page={item.page}
                    className={styles.menuLink}
                    onNavigate={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </ChapterLink>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.menuFoot}>
            <Button href={whatsappHref(introMessage())} external icon={<ArrowUpRight size={16} />}>
              Discuss a project on WhatsApp
            </Button>
            <ContactLinks whatsapp={false} layout="column" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
