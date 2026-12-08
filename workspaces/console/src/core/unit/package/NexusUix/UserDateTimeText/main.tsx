import { generateMain } from "@mirage-x/server";
import {
  StyledColorVariable,
  StyledFontVariable,
  StyledMaterialVariable,
} from "../../../../lib/styledUnit/index.js";

import { unitConfig } from "./detail.js";

const Unit = generateMain(unitConfig);

export const O = (
  props: Omit<
    Parameters<typeof Unit>[0],
    "styledFont" | "styledColor" | "styledMaterial"
  > & {
    styledFont?: StyledFontVariable;
    styledColor?: StyledColorVariable;
    styledMaterial?: StyledMaterialVariable;
  },
) => {
  return Unit({
    ...props,
    styledFont: props.styledFont?.variableName,
    styledColor: props.styledColor?.variableName,
    styledMaterial: props.styledMaterial?.variableName,
  });
};
