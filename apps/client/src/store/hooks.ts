import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// No need for TypedUseSelectorHook anymore
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <TSelected>(selector: (state: RootState) => TSelected) => useSelector(selector);
