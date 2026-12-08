import { generateMain } from "@mirage-x/server";
import {
  StyledColorVariable,
  StyledMaterialVariable,
} from "../../../../lib/styledUnit/index.js";

import { unitConfig } from "./detail.js";

const Unit = generateMain(unitConfig);

export const O = (
  props: Omit<Parameters<typeof Unit>[0], "styledMaterial" | "styledColor"> & {
    styledMaterial?: StyledMaterialVariable;
    styledColor?: StyledColorVariable;
  },
) => {
  return Unit({
    ...props,
    styledMaterial: props.styledMaterial?.variableName,
    styledColor: props.styledColor?.variableName,
  });
};
