import { useAppContext } from "../appContext.js";
import { Animation } from "./animation/index.js";
import { SetMeteor } from "./setMeteor/index.js";

export const Simulation = () => {
  const { appState } = useAppContext();

  switch (appState.simulationState.mode) {
    case "SetMeteor":
      return <SetMeteor simulationState={appState.simulationState} />;
    case "ANIMATION":
      return <Animation simulationState={appState.simulationState} />;
    default:
      return null;
  }
};
