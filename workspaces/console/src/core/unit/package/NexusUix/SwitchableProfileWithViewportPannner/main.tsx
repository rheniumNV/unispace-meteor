import { generateMain } from "@mirage-x/server";
import {
  StyledSpriteVariable,
  StyledFontVariable,
  StyledMaterialVariable,
} from "../../../../lib/styledUnit/index.js";

import { unitConfig } from "./detail.js";

const Unit = generateMain(unitConfig);

export const O = (
  props: Omit<
    Parameters<typeof Unit>[0],
    | "styledFont"
    | "styledSprite"
    | "styledMaterial"
    | "styledSpriteShadow"
    | "styledMaterialShadow"
  > & {
    styledFont?: StyledFontVariable;
    styledSprite?: StyledSpriteVariable;
    styledMaterial?: StyledMaterialVariable;
    styledSpriteShadow?: StyledSpriteVariable;
    styledMaterialShadow?: StyledMaterialVariable;
  },
) => {
  return Unit({
    ...props,
    styledFont: props.styledFont?.variableName,
    styledSprite: props.styledSprite?.variableName,
    styledMaterial: props.styledMaterial?.variableName,
    styledSpriteShadow: props.styledSpriteShadow?.variableName,
    styledMaterialShadow: props.styledMaterialShadow?.variableName,
  });
};
