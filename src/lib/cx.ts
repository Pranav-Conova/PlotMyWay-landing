/** Joins class names, leaving out the ones that are false. */
export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");
