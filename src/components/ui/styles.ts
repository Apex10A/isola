/** Text link whose underline draws in from the left on hover and keyboard focus (scaleX only). */
export const drawUnderline =
  "relative after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left " +
  "after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-brand " +
  "hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";
