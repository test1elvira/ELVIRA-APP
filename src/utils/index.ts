// Utility functions

// Re-export state utilities
export * from "./stateUtils";
export * from "./contextUtils";

export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const cn = (
  ...classes: (string | undefined | null | false)[]
): string => {
  return classes.filter(Boolean).join(" ");
};

export * from "./dataAccess";
export * from "./pagination";
export * from "./sorting";
