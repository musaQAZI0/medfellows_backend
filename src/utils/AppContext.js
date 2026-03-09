import { createContext, useState } from "react";
import { Animated } from "react-native";

const AppContext = createContext();

export const AppContextProvider = ({children}) => {
    const initialValue = {
        isSubscribeCheck : false,
    }

    const [isSubscribeCheck, setIsSubscribeCheck] = useState(initialValue.isSubscribeCheck);

    const resetContext = () => {
        setIsSubscribeCheck(initialValue.isSubscribeCheck)
    }

    return (
        <AppContext.Provider value={{
            resetContext, isSubscribeCheck, setIsSubscribeCheck,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export default AppContext;