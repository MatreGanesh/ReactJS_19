import { createContext, useState, useContext } from "react";

export const StateContext = createContext(null);

// Custom hook to access the shared state from StateContext
// This simplifies consuming context in components by avoiding repeated useContext(StateContext)
// Since this hook directly accesses StateContext, there's no need to import or use other contexts here
export const useStateContext = () => {
    const stateContext = useContext(StateContext);
    return stateContext;
};

export const ContextProvider = ({ children }) => {

    const [count, setCount] = useState(0);
    const [items, setItems] = useState([]);

    return (
        <StateContext.Provider value={{ count, setCount, items, setItems }}>
            {children}
        </StateContext.Provider>

    )
}