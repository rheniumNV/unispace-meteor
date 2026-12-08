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
    | "styledSprite"
    | "styledMaterial"
    | "styledSpriteShadow"
    | "styledMaterialShadow"
    | "styledColor"
  > & {
    styledSprite?: StyledSpriteVariable;
    styledMaterial?: StyledMaterialVariable;
    styledSpriteShadow?: StyledSpriteVariable;
    styledMaterialShadow?: StyledMaterialVariable;
    styledColor?: StyledColorVariable;
  },
) => {
  return Unit({
    ...props,
    styledSprite: props.styledSprite?.variableName,
    styledMaterial: props.styledMaterial?.variableName,
    styledSpriteShadow: props.styledSpriteShadow?.variableName,
    styledMaterialShadow: props.styledMaterialShadow?.variableName,
    styledColor: props.styledColor?.variableName,
  });
};
