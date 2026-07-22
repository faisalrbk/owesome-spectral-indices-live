// types/calcite.d.ts
/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { JSX as CalciteJSX } from "@esri/calcite-components";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends CalciteJSX.IntrinsicElements {}
  }
}
