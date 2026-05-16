import { Dispatch, SetStateAction } from "react";

export const pages = ["home", "people", "activity", "calculator", "training"]
export type pageType = typeof pages[number];
export type pageStateProps = [pageType, Dispatch<SetStateAction<pageType>>]