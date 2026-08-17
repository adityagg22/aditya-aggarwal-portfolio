'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { THEME_EVENT, isDark, toggleTheme } from '@/lib/theme';

const EMAIL = 'aggarw75@msu.edu';
const RESUME = '/Aditya_Aggarwal_Resume.pdf';

type Action = {
  id: string;
  label: string;
  group: string;
  keywords?: string;
  hint?: string;
  icon: ComponentType<{ size?: number }>;
  run: () => void | Promise<void>;
  /** Actions that show feedback in place (copy, theme) keep the palette open. */
  keepOpen?: boolean;
};

const sections: [string, string][] = [
  ['About', 'about'],
  ['Education', 'education'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
];

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const openPalette = useCallback(() => {
    setQuery('');
    setActive(0);
    setDark(isDark());
    setOpen(true);
  }, []);

  const actions = useMemo<Action[]>(() => {
    const navigate: Action[] = sections.map(([label, id]) => ({
      id: `nav-${id}`,
      label: `Go to ${label}`,
      group: 'Navigate',
      keywords: `${label} section jump scroll`,
      icon: ArrowRight,
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
    }));

    return [
      ...navigate,
      {
        id: 'copy-email',
        label: copied ? 'Copied to clipboard' : 'Copy email address',
        group: 'Contact',
        keywords: 'email clipboard address reach out message',
        hint: EMAIL,
        icon: copied ? Check : Copy,
        keepOpen: true,
        run: async () => {
          await navigator.clipboard.writeText(EMAIL);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'email',
        label: 'Send an email',
        group: 'Contact',
        keywords: 'mailto contact hire reach out',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${EMAIL}`;
        },
      },
      {
        id: 'resume',
        label: 'Download résumé',
        group: 'Contact',
        keywords: 'cv pdf resume download',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = RESUME;
          link.download = '';
          document.body.appendChild(link);
          link.click();
          link.remove();
        },
      },
      {
        id: 'github',
        label: 'GitHub profile',
        group: 'Links',
        keywords: 'github code source repos',
        icon: ExternalLink,
        run: () => openExternal('https://github.com/adityagg22'),
      },
      {
        id: 'linkedin',
        label: 'LinkedIn profile',
        group: 'Links',
        keywords: 'linkedin social network connect',
        icon: ExternalLink,
        run: () => openExternal('https://www.linkedin.com/in/aditya-aggarwal-52a2a2210/'),
      },
      {
        id: 'cloudmart-live',
        label: 'Cloudmart — live demo',
        group: 'Links',
        keywords: 'cloudmart project demo ecommerce aws site',
        icon: ExternalLink,
        run: () => openExternal('https://cloudmart-bay.vercel.app/'),
      },
      {
        id: 'cloudmart-repo',
        label: 'Cloudmart — source code',
        group: 'Links',
        keywords: 'cloudmart project github repo code',
        icon: ExternalLink,
        run: () => openExternal('https://github.com/adityagg22/cloudmart'),
      },
      {
        id: 'theme',
        label: dark ? 'Switch to light theme' : 'Switch to dark theme',
        group: 'Preferences',
        keywords: 'theme dark light mode appearance toggle',
        icon: dark ? Sun : Moon,
        keepOpen: true,
        run: () => toggleTheme(),
      },
    ];
  }, [copied, dark]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? actions.filter((action) =>
          `${action.label} ${action.group} ${action.keywords ?? ''}`.toLowerCase().includes(q),
        )
      : actions;

    const byGroup = new Map<string, Action[]>();
    matched.forEach((action) => {
      const bucket = byGroup.get(action.group);
      if (bucket) bucket.push(action);
      else byGroup.set(action.group, [action]);
    });
    return [...byGroup.entries()];
  }, [actions, query]);

  const flat = useMemo(() => groups.flatMap(([, items]) => items), [groups]);
  const activeIndex = Math.min(active, Math.max(flat.length - 1, 0));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => {
          if (current) return false;
          setQuery('');
          setActive(0);
          setDark(isDark());
          return true;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onThemeChange = (event: Event) => {
      setDark((event as CustomEvent<{ dark: boolean }>).detail.dark);
    };
    window.addEventListener(THEME_EVENT, onThemeChange);
    return () => window.removeEventListener(THEME_EVENT, onThemeChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const runAction = useCallback((action: Action | undefined) => {
    if (!action) return;
    if (action.keepOpen) {
      void action.run();
      return;
    }
    setOpen(false);
    requestAnimationFrame(() => void action.run());
  }, []);

  const onPanelKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (flat.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((current) => (Math.min(current, flat.length - 1) + 1) % flat.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((current) => (Math.min(current, flat.length - 1) - 1 + flat.length) % flat.length);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      runAction(flat[activeIndex]);
    }
  };

  return (
    <>
      <button className="cmdk-trigger" onClick={openPalette} type="button" aria-label="Open command palette">
        <Search size={14} />
        <span className="cmdk-trigger-label">Search</span>
        <kbd className="cmdk-kbd">⌘K</kbd>
      </button>

      {/* Portaled to <body>: the sticky header's backdrop-filter makes it a
          containing block for fixed-position descendants, which would clip the
          overlay to the header instead of covering the viewport. */}
      {open ? createPortal(
        <div className="cmdk-backdrop" onMouseDown={() => setOpen(false)}>
          <div
            className="cmdk-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={onPanelKeyDown}
          >
            <div className="cmdk-input-row">
              <Search size={16} className="cmdk-input-icon" />
              <input
                ref={inputRef}
                className="cmdk-input"
                placeholder="Search sections, links, actions…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={flat[activeIndex] ? `cmdk-item-${flat[activeIndex].id}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="cmdk-kbd">esc</kbd>
            </div>

            <div className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
              {flat.length === 0 ? (
                <p className="cmdk-empty">No results for “{query}”</p>
              ) : (
                groups.map(([group, items]) => (
                  <div key={group} role="group" aria-label={group}>
                    <p className="cmdk-group-label">{group}</p>
                    {items.map((action) => {
                      const index = flat.indexOf(action);
                      const Icon = action.icon;
                      return (
                        <div
                          key={action.id}
                          id={`cmdk-item-${action.id}`}
                          className="cmdk-item"
                          role="option"
                          aria-selected={index === activeIndex}
                          data-active={index === activeIndex}
                          onMouseMove={() => setActive(index)}
                          onClick={() => runAction(action)}
                        >
                          <span className="cmdk-item-icon"><Icon size={15} /></span>
                          <span>{action.label}</span>
                          {action.hint ? <span className="cmdk-item-hint">{action.hint}</span> : null}
                        </div>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="cmdk-footer">
              <span><kbd className="cmdk-kbd">↑</kbd><kbd className="cmdk-kbd">↓</kbd> navigate</span>
              <span><kbd className="cmdk-kbd">↵</kbd> select</span>
              <span><kbd className="cmdk-kbd">esc</kbd> close</span>
            </div>
          </div>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
