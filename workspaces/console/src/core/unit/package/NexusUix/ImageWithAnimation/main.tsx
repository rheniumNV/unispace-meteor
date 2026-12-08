import { generateMain } from "@mirage-x/server";
import { StyledColorVariable } from "../../../../lib/styledUnit/index.js";

import { unitConfig } from "./detail.js";

const Unit = generateMain(unitConfig);

export const O = (
  props: Omit<Parameters<typeof Unit>[0], "styledColor"> & {
    styledColor?: StyledColorVariable;
  },
) => {
  return Unit({
    ...props,
    styledColor: props.styledColor?.variableName,
  });
};
