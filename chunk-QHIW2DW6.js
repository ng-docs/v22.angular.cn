import {
  Toolbar,
  ToolbarWidget,
  ToolbarWidgetGroup
} from "./chunk-S7MWKSEE.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import {
  Dir
} from "./chunk-OQQAJVND.js";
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
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/toolbar/src/rtl/retro/app/app.ts
init_core();
init_core();
var App = class _App {
  bold = signal(
    false,
    ...ngDevMode ? [{ debugName: "bold" }] : (
      /* istanbul ignore next */
      []
    )
  );
  italic = signal(
    false,
    ...ngDevMode ? [{ debugName: "italic" }] : (
      /* istanbul ignore next */
      []
    )
  );
  underlined = signal(
    false,
    ...ngDevMode ? [{ debugName: "underlined" }] : (
      /* istanbul ignore next */
      []
    )
  );
  alignment = signal(
    "left",
    ...ngDevMode ? [{ debugName: "alignment" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 22, vars: 6, consts: [["ngToolbar", "", "dir", "rtl", "aria-label", "Text Formatting Tools", 1, "rtl-retro-toolbar"], [1, "group"], ["ngToolbarWidget", "", "value", "undo", "type", "button", "aria-label", "undo", "translate", "no", 1, "material-symbols-outlined"], ["ngToolbarWidget", "", "value", "redo", "type", "button", "aria-label", "redo", "translate", "no", 1, "material-symbols-outlined"], ["role", "separator", 1, "separator"], ["ngToolbarWidget", "", "value", "bold", "type", "button", "aria-label", "bold", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "value", "italic", "type", "button", "aria-label", "italic", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "value", "underlined", "type", "button", "aria-label", "underlined", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidgetGroup", "", "role", "radiogroup", "aria-label", "Text alignment options", 1, "group"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align left", "aria-label", "align left", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align center", "aria-label", "align center", "translate", "no", 1, "material-symbols-outlined", 3, "click"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align right", "aria-label", "align right", "translate", "no", 1, "material-symbols-outlined", 3, "click"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275text(3, " undo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 3);
      \u0275\u0275text(5, " redo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(6, "div", 4);
      \u0275\u0275elementStart(7, "div", 1)(8, "button", 5);
      \u0275\u0275listener("click", function App_Template_button_click_8_listener() {
        return ctx.bold.set(!ctx.bold());
      });
      \u0275\u0275text(9, " format_bold ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "button", 6);
      \u0275\u0275listener("click", function App_Template_button_click_10_listener() {
        return ctx.italic.set(!ctx.italic());
      });
      \u0275\u0275text(11, " format_italic ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 7);
      \u0275\u0275listener("click", function App_Template_button_click_12_listener() {
        return ctx.underlined.set(!ctx.underlined());
      });
      \u0275\u0275text(13, " format_underlined ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(14, "div", 4);
      \u0275\u0275elementStart(15, "div", 8)(16, "button", 9);
      \u0275\u0275listener("click", function App_Template_button_click_16_listener() {
        return ctx.alignment.set("left");
      });
      \u0275\u0275text(17, " format_align_left ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "button", 10);
      \u0275\u0275listener("click", function App_Template_button_click_18_listener() {
        return ctx.alignment.set("center");
      });
      \u0275\u0275text(19, " format_align_center ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "button", 11);
      \u0275\u0275listener("click", function App_Template_button_click_20_listener() {
        return ctx.alignment.set("right");
      });
      \u0275\u0275text(21, " format_align_right ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275attribute("aria-pressed", ctx.bold());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", ctx.italic());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-pressed", ctx.underlined());
      \u0275\u0275advance(4);
      \u0275\u0275attribute("aria-checked", ctx.alignment() === "left");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-checked", ctx.alignment() === "center");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-checked", ctx.alignment() === "right");
    }
  }, dependencies: [Dir, Toolbar, ToolbarWidget, ToolbarWidgetGroup], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: color-mix(in srgb, var(--%NS%vivid-pink) 80%, var(--%NS%page-background));\n  --%NS%retro-pressed-tint: #fbfbfb;\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n.docs-dark-mode[_nghost-%COMP%], .docs-dark-mode   [_nghost-%COMP%] {\n  --%NS%retro-pressed-tint: #151417;\n}\n[ngToolbar][_ngcontent-%COMP%] {\n  gap: 1.5rem;\n  display: flex;\n  padding: 1rem;\n}\n.group[_ngcontent-%COMP%] {\n  gap: 1rem;\n  display: flex;\n}\n.separator[_ngcontent-%COMP%] {\n  width: 1px;\n  align-self: center;\n  height: calc(100% - 1rem);\n  background-color: var(--%NS%quinary-contrast);\n}\n[ngToolbarWidget][_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  font-size: 1.25rem;\n  color: var(--%NS%page-background);\n  background-color: var(--%NS%retro-button-color);\n  box-shadow: var(--%NS%retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus, \n[ngToolbarWidget][_ngcontent-%COMP%]:hover {\n  transform: translate(1px, 1px);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:active, \n[ngToolbarWidget][aria-pressed=true][_ngcontent-%COMP%], \n[ngToolbarWidget][aria-checked=true][_ngcontent-%COMP%] {\n  transform: translate(4px, 4px);\n  box-shadow: var(--%NS%retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--%NS%retro-button-color) 60%, var(--%NS%retro-pressed-tint));\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--%NS%retro-button-color);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Dir, Toolbar, ToolbarWidget, ToolbarWidgetGroup], template: `<div ngToolbar dir="rtl" class="rtl-retro-toolbar" aria-label="Text Formatting Tools">
  <div class="group">
    <button
      ngToolbarWidget
      value="undo"
      type="button"
      aria-label="undo"
      class="material-symbols-outlined"
      translate="no"
    >
      undo
    </button>

    <button
      ngToolbarWidget
      value="redo"
      type="button"
      aria-label="redo"
      class="material-symbols-outlined"
      translate="no"
    >
      redo
    </button>
  </div>

  <div class="separator" role="separator"></div>

  <div class="group">
    <button
      ngToolbarWidget
      value="bold"
      type="button"
      aria-label="bold"
      class="material-symbols-outlined"
      [attr.aria-pressed]="bold()"
      (click)="bold.set(!bold())"
      translate="no"
    >
      format_bold
    </button>

    <button
      ngToolbarWidget
      value="italic"
      type="button"
      aria-label="italic"
      class="material-symbols-outlined"
      [attr.aria-pressed]="italic()"
      (click)="italic.set(!italic())"
      translate="no"
    >
      format_italic
    </button>

    <button
      ngToolbarWidget
      value="underlined"
      type="button"
      aria-label="underlined"
      class="material-symbols-outlined"
      [attr.aria-pressed]="underlined()"
      (click)="underlined.set(!underlined())"
      translate="no"
    >
      format_underlined
    </button>
  </div>

  <div class="separator" role="separator"></div>

  <div ngToolbarWidgetGroup role="radiogroup" class="group" aria-label="Text alignment options">
    <button
      ngToolbarWidget
      role="radio"
      type="button"
      value="align left"
      aria-label="align left"
      class="material-symbols-outlined"
      [attr.aria-checked]="alignment() === 'left'"
      (click)="alignment.set('left')"
      translate="no"
    >
      format_align_left
    </button>

    <button
      ngToolbarWidget
      role="radio"
      type="button"
      value="align center"
      aria-label="align center"
      class="material-symbols-outlined"
      [attr.aria-checked]="alignment() === 'center'"
      (click)="alignment.set('center')"
      translate="no"
    >
      format_align_center
    </button>

    <button
      ngToolbarWidget
      role="radio"
      type="button"
      value="align right"
      aria-label="align right"
      class="material-symbols-outlined"
      [attr.aria-checked]="alignment() === 'right'"
      (click)="alignment.set('right')"
      translate="no"
    >
      format_align_right
    </button>
  </div>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/toolbar/src/rtl/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--vivid-pink) 80%, var(--page-background));\n  --retro-pressed-tint: #fbfbfb;\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n:host-context(.docs-dark-mode) {\n  --retro-pressed-tint: #151417;\n}\n[ngToolbar] {\n  gap: 1.5rem;\n  display: flex;\n  padding: 1rem;\n}\n.group {\n  gap: 1rem;\n  display: flex;\n}\n.separator {\n  width: 1px;\n  align-self: center;\n  height: calc(100% - 1rem);\n  background-color: var(--quinary-contrast);\n}\n[ngToolbarWidget] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  font-size: 1.25rem;\n  color: var(--page-background);\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngToolbarWidget]:focus,\n[ngToolbarWidget]:hover {\n  transform: translate(1px, 1px);\n}\n[ngToolbarWidget]:active,\n[ngToolbarWidget][aria-pressed=true],\n[ngToolbarWidget][aria-checked=true] {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--retro-pressed-tint));\n}\n[ngToolbarWidget]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--retro-button-color);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/toolbar/src/rtl/retro/app/app.ts", lineNumber: 11 });
})();
export {
  App
};
//# debugId=6967c759-63bd-5847-859c-773818b0de30
//# sourceMappingURL=chunk-QHIW2DW6.js.map
