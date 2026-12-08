import { VerticalLayout } from "../../../unit/package/PrimitiveUix/main.js";
import { SimpleButton } from "../../components/simpleButton/index.js";

export const LoadNasaApiSimulationData = () => {
  return (
    <VerticalLayout forceExpandChildHeight={false} spacing={10}>
      <SimpleButton text="Load" />
    </VerticalLayout>
  );
};
