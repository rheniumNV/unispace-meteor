import { generateMain } from "@mirage-x/server";
import {
  StyledColorVariable,
  StyledMaterialVariable,
  StyledSpriteVariable,
} from "../../../../lib/styledUnit/index.js";

import { unitConfig } from "./detail.js";

const Unit = generateMain(unitConfig);

export const O = (
  props: Omit<
    Parameters<typeof Unit>[0],
    "styledSprite" | "styledMaterial" | "styledFalseColor" | "styledTrueColor"
  > & {
    styledSprite?: StyledSpriteVariable;
    styledMaterial?: StyledMaterialVariable;
    styledFalseColor?: StyledColorVariable;
    styledTrueColor?: StyledColorVariable;
  },
) => {
  return Unit({
    ...props,
    styledSprite: props.styledSprite?.variableName,
    styledMaterial: props.styledMaterial?.variableName,
    styledFalseColor: props.styledFalseColor?.variableName,
    styledTrueColor: props.styledTrueColor?.variableName,
  });
};
