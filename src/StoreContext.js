import React from 'react';
import CommonStore from "./stores/commonStore";

const Context = React.createContext();

export const store = new CommonStore(); 

export const StoreProvider = ({children}) => {
  return <Context.Provider value={store}>{children}</Context.Provider>;
};

export default Context;
