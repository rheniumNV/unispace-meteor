import { FunctionEnv } from "@mirage-x/core";
import { StyledButton, StyledText } from "../../../unit/package/StyledUix/main.js";
import { Color, Sprite } from "../../style.js";
import { StyledColorVariable } from "../../../lib/styledUnit/index.js";

export const SimpleButton = (props: {
  enabled?: boolean;
  text: string;
  onClick?: (env: FunctionEnv) => void;
  overrideStyledColor?: StyledColorVariable;
}) => {
  return (
    <StyledButton
      enabled={props.enabled ?? true}
      onClick={props.onClick}
      styledColor={props.overrideStyledColor ?? Color.button}
      styledSprite={Sprite.button}
    >
      <StyledText
        content={props.text}
        horizontalAlign="Center"
        horizontalAutoSize
        styledColor={Color.text}
        verticalAlign="Middle"
        verticalAutoSize
      />
    </StyledButton>
  );
};
