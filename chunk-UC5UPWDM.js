import {
  Grid,
  GridCell,
  GridCellWidget,
  GridRow
} from "./chunk-HZML5S45.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/grid/src/pill-list/retro/app/app.ts
init_core();
init_core();
function App_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "span", 2);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 2)(4, "button", 3);
    \u0275\u0275listener("click", function App_For_2_Template_button_click_4_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeTag($index_r2));
    });
    \u0275\u0275text(5, " close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const tag_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", tag_r4);
  }
}
var App = class _App {
  tags = signal(
    ["Unleash", "Your", "Creativity", "With", "Angular", "Aria"],
    ...ngDevMode ? [{ debugName: "tags" }] : (
      /* istanbul ignore next */
      []
    )
  );
  removeTag(index) {
    this.tags.update((tags) => [...tags.slice(0, index), ...tags.slice(index + 1)]);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 3, vars: 0, consts: [["ngGrid", "", "colWrap", "continuous", 1, "retro-pill-list"], ["ngGridRow", ""], ["ngGridCell", ""], ["ngGridCellWidget", "", "aria-label", "remove tag", "translate", "no", 1, "material-symbols-outlined", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, App_For_2_Template, 6, 1, "div", 1, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.tags());
    }
  }, dependencies: [Grid, GridRow, GridCell, GridCellWidget], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: color-mix(in srgb, var(--%NS%always-pink) 90%, var(--%NS%page-background));\n  --%NS%retro-button-text-color: color-mix(in srgb, var(--%NS%always-pink) 10%, white);\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n[ngGrid][_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 1rem;\n  max-width: 400px;\n}\n[ngGridRow][_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0 0.25rem 0 0.75rem;\n  color: var(--%NS%retro-button-text-color);\n  background-color: var(--%NS%retro-button-color);\n  box-shadow: var(--%NS%retro-clickable-shadow);\n}\n[ngGridRow][_ngcontent-%COMP%]:focus-within, \n[ngGridRow][_ngcontent-%COMP%]:hover {\n  outline-offset: 4px;\n  outline: 4px dashed color-mix(in srgb, var(--%NS%hot-pink) 90%, transparent);\n}\n[ngGridRow][_ngcontent-%COMP%]:has(button[ngGridCellWidget]:focus), \n[ngGridRow][_ngcontent-%COMP%]:has(button[ngGridCellWidget]:hover) {\n  outline: none;\n}\n[ngGridCell][_ngcontent-%COMP%] {\n  display: flex;\n  outline: none;\n}\nbutton[ngGridCellWidget][_ngcontent-%COMP%] {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  font-size: 1.5rem;\n  margin: 0.25rem;\n  cursor: pointer;\n}\nbutton[ngGridCellWidget][_ngcontent-%COMP%]:focus, \nbutton[ngGridCellWidget][_ngcontent-%COMP%]:hover {\n  outline-offset: 8px;\n  outline: 4px dashed color-mix(in srgb, var(--%NS%hot-pink) 90%, transparent);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Grid, GridRow, GridCell, GridCellWidget], template: '<div ngGrid colWrap="continuous" class="retro-pill-list">\n  @for (tag of tags(); track $index) {\n    <div ngGridRow>\n      <span ngGridCell>#{{ tag }}</span>\n      <span ngGridCell>\n        <button\n          ngGridCellWidget\n          aria-label="remove tag"\n          class="material-symbols-outlined"\n          (click)="removeTag($index)"\n          translate="no"\n        >\n          close\n        </button>\n      </span>\n    </div>\n  }\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/grid/src/pill-list/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--always-pink) 90%, var(--page-background));\n  --retro-button-text-color: color-mix(in srgb, var(--always-pink) 10%, white);\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n[ngGrid] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 1rem;\n  max-width: 400px;\n}\n[ngGridRow] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0 0.25rem 0 0.75rem;\n  color: var(--retro-button-text-color);\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-clickable-shadow);\n}\n[ngGridRow]:focus-within,\n[ngGridRow]:hover {\n  outline-offset: 4px;\n  outline: 4px dashed color-mix(in srgb, var(--hot-pink) 90%, transparent);\n}\n[ngGridRow]:has(button[ngGridCellWidget]:focus),\n[ngGridRow]:has(button[ngGridCellWidget]:hover) {\n  outline: none;\n}\n[ngGridCell] {\n  display: flex;\n  outline: none;\n}\nbutton[ngGridCellWidget] {\n  border: unset;\n  padding: unset;\n  color: unset;\n  background: unset;\n  font-size: 1.5rem;\n  margin: 0.25rem;\n  cursor: pointer;\n}\nbutton[ngGridCellWidget]:focus,\nbutton[ngGridCellWidget]:hover {\n  outline-offset: 8px;\n  outline: 4px dashed color-mix(in srgb, var(--hot-pink) 90%, transparent);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/grid/src/pill-list/retro/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=2c6d5e21-af78-510e-b746-445f9cabddd0
//# sourceMappingURL=chunk-UC5UPWDM.js.map
