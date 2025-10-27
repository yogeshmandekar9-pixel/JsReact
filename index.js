import App from "./App";
import { Provider} from 'react-redux';
import { store } from './store/store';
import { themes, Context } from './screens/Context'
import global from './config';
import { registerRootComponent } from 'expo';
import { useState } from "react";


function useForceUpdate() {
  const [state, setState] = useState(0);
  return () => setState((state) => state + 1);
}
function main() {
  const [context, setContext] = useState(global.mode.default);
  const forceUpdate = useForceUpdate();
  return <Provider store={store}>
  <Context.Provider value={[context, setContext, forceUpdate]}><App /></Context.Provider>
</Provider>;
}

registerRootComponent(main);