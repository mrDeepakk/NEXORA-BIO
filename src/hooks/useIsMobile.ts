import { useMediaQuery } from "./useMediaQuery";
import { BREAKPOINTS } from "../lib/constants";

export function useIsMobile(breakpoint: number = BREAKPOINTS.mobile): boolean {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`);
}