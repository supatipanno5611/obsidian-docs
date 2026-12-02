import raw from "../copy/site.yaml?raw";
import { loadCopy } from "./copy";
import type { SiteCopy } from "./types";

export const site = loadCopy<SiteCopy>(raw);
