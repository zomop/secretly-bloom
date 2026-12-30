import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import * as React from "react";

// Keep component tests deterministic: render motion elements immediately with
// their DOM attributes/behaviour intact, without waiting for exit animations.
// Component identities are cached so React does not remount the tree per render.
vi.mock("framer-motion", () => {
  const cache = new Map<string, React.ComponentType<Record<string, unknown>>>();
  const getComponent = (tag: string) => {
    let Component = cache.get(tag);
    if (!Component) {
      Component = ({ children, ...props }: Record<string, unknown>) => {
        const {
          initial,
          animate,
          exit,
          transition,
          whileHover,
          whileTap,
          variants,
          custom,
          ...rest
        } = props;
        void initial; void animate; void exit; void transition;
        void whileHover; void whileTap; void variants; void custom;
        return React.createElement(tag, rest, children as React.ReactNode);
      };
      cache.set(tag, Component);
    }
    return Component;
  };
  return {
    motion: new Proxy({} as Record<string, unknown>, {
      get: (_target, tag: string) => getComponent(tag),
    }),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  };
});

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    priority,
    fill,
    sizes,
    ...props
  }: Record<string, unknown>) => {
    void priority; void fill; void sizes;
    return React.createElement("img", { src, alt, ...props });
  },
}));

afterEach(() => cleanup());
