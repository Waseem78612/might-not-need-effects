import "./App.css";
import TransformDataWithOutEffect from "./Components/TransformDataWithOutEffect";
import CacheCalCulationWithOutEffect from "./Components/CacheCalCulationWithOutEffect";
import ResetStateWithOutEffects from "./Components/ResetStateWithOutEffects";
import SubmitFormWithOutEffects from "./Components/SubmitFormWithOutEffects";
function App() {
  return (
    <>
      <h1
        className="
  text-2xl sm:text-3xl md:text-4xl lg:text-5xl
  font-bold
  text-gray-800 dark:text-gray-100
  text-center
  mb-4 sm:mb-6 md:mb-8
"
      >
        Might Not Need Effect
      </h1>
      <TransformDataWithOutEffect />
      <CacheCalCulationWithOutEffect />
      <ResetStateWithOutEffects />
      <SubmitFormWithOutEffects />
    </>
  );
}

export default App;
