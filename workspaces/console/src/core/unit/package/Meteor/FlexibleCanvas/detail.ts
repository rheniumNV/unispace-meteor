import {
  DetailBase,
  generateUnitConfig,
  getMainProps,
  getMirrorProps,
  getWebProps,
} from "@mirage-x/core";

const detail = {
  code: "Meteor/FlexibleCanvas",
  propsConfig: {},
  children: "multi",
} as const satisfies DetailBase;

export type MainProps = getMainProps<typeof detail>;
export type MirrorProps = getMirrorProps<typeof detail>;
export type WebProps = getWebProps<typeof detail>;
export const unitConfig = generateUnitConfig(detail);
