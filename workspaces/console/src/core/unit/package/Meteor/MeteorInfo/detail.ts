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
  code: "Meteor/MeteorInfo",
  propsConfig: {
    title: UnitProp.String(""),
    description: UnitProp.String(""),
    density: UnitProp.String(""),
    size: UnitProp.String(""),
    onClick: UnitProp.Function((_env: FunctionEnv) => {}),
    imageUrl: UnitProp.Uri(""),
  },
  children: "multi",
} as const satisfies DetailBase;

export type MainProps = getMainProps<typeof detail>;
export type MirrorProps = getMirrorProps<typeof detail>;
export type WebProps = getWebProps<typeof detail>;
export const unitConfig = generateUnitConfig(detail);
