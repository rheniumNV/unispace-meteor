import {
  DetailBase,
  UnitProp,
  generateUnitConfig,
  getMainProps,
  getMirrorProps,
  getWebProps,
} from "@mirage-x/core";

const detail = {
  code: "Meteor/Line",
  propsConfig: {
    start: UnitProp.Float3([0, 0, 0]),
    end: UnitProp.Float3([0, 0, 0]),
  },
  children: "multi",
} as const satisfies DetailBase;

export type MainProps = getMainProps<typeof detail>;
export type MirrorProps = getMirrorProps<typeof detail>;
export type WebProps = getWebProps<typeof detail>;
export const unitConfig = generateUnitConfig(detail);
