import { AppContextProvider } from "./appContext.js";
import { MainUi } from "./mainUi/index.js";
import { Simulation } from "./simulation/index.js";
import { StyledSpace } from "./style.js";

export const App = () => {
  return (
    <StyledSpace>
      <AppContextProvider>
        <Simulation />
        <MainUi />
      </AppContextProvider>
    </StyledSpace>
  );
};
