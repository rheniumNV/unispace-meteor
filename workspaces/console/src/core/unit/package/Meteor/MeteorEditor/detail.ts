import { FunctionEnv } from "@mirage-x/core";
import {
  DetailBase,
  UnitProp,
  generateUnitConfig,
  getMainProps,
  getMirrorProps,
  getWebProps,
} from "@mirage-x/core";

const detail = {
  code: "Meteor/MeteorEditor",
  propsConfig: {
    title: UnitProp.String(""),
    description: UnitProp.String(""),
    density: UnitProp.String(""),
    size: UnitProp.String(""),
    speed: UnitProp.String(""),
    positionX: UnitProp.String(""),
    positionY: UnitProp.String(""),
    positionZ: UnitProp.String(""),
    onClickSelectPreset: UnitProp.Function((_env: FunctionEnv) => {}),
  },
  children: "multi",
} as const satisfies DetailBase;

export type MainProps = getMainProps<typeof detail>;
export type MirrorProps = getMirrorProps<typeof detail>;
export type WebProps = getWebProps<typeof detail>;
export const unitConfig = generateUnitConfig(detail);
