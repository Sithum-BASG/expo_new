import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const mountRegistry = new Map<string, () => void>();
const pendingForceIds = new Set<string>();
let activeNavigationTarget: { id: string; expiresAt: number } | null = null;
let layoutRaf: number | null = null;

export function registerLazySection(id: string, mountFn: () => void): () => void {
  mountRegistry.set(id, mountFn);
  if (pendingForceIds.has(id)) {
    pendingForceIds.delete(id);
    mountFn();
  }
  return () => {
    if (mountRegistry.get(id) === mountFn) {
      mountRegistry.delete(id);
    }
  };
}

export function forceMountSection(id: string): void {
  const cleanId = id.replace(/^#/, '');
  if (!cleanId) return;
  const mountFn = mountRegistry.get(cleanId);
  if (mountFn) {
    mountFn();
  } else {
    pendingForceIds.add(cleanId);
  }
}

export function notifyLayoutChange(mountedId?: string): void {
  if (typeof window === 'undefined') return;

  if (layoutRaf === null) {
    layoutRaf = window.requestAnimationFrame(() => {
      layoutRaf = null;
      window.dispatchEvent(new CustomEvent('expo:layout-change'));
      ScrollTrigger.refresh();
    });
  }

  if (
    activeNavigationTarget &&
    Date.now() < activeNavigationTarget.expiresAt
  ) {
    const targetId = activeNavigationTarget.id;
    if (mountedId === targetId) {
      activeNavigationTarget = null;
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (!el) return;
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: 0, duration: 0.6 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

export function scrollToSection(hrefOrId: string, duration = 1.2): void {
  if (typeof window === 'undefined') return;
  const id = hrefOrId.replace(/^#/, '');

  if (!id || id === 'hero') {
    activeNavigationTarget = null;
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  forceMountSection(id);
  activeNavigationTarget = { id, expiresAt: Date.now() + 2500 };

  window.requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: 0, duration });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
