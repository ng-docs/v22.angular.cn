import {
  Listbox,
  Option
} from "./chunk-3II5AZHQ.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget
} from "./chunk-LZBWC2V3.js";
import {
  CdkConnectedOverlay,
  OverlayModule
} from "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  ViewChild,
  afterRenderEffect,
  computed,
  forwardRef,
  init_core,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/multiselect/src/icons/retro/app/app.ts
init_core();
init_core();
var _c0 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
var _forTrack0 = ($index, $item) => $item.value;
function App_ng_template_9_ng_template_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 14);
    \u0275\u0275text(6, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const label_r4 = ctx.$implicit;
    \u0275\u0275property("value", label_r4.value)("label", label_r4.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(label_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(label_r4.value);
  }
}
function App_ng_template_9_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10, 1);
    \u0275\u0275twoWayListener("valueChange", function App_ng_template_9_ng_template_0_Template_div_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedValues, $event) || (ctx_r2.selectedValues = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(3, App_ng_template_9_ng_template_0_For_4_Template, 7, 4, "div", 11, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listbox_r5 = \u0275\u0275reference(2);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("multi", true)("tabindex", -1);
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedValues);
    \u0275\u0275property("activeDescendant", listbox_r5.activeDescendant());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.labels);
  }
}
function App_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_9_ng_template_0_Template, 5, 4, "ng-template", 8);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const combobox_r6 = \u0275\u0275reference(1);
    \u0275\u0275property("combobox", combobox_r6);
  }
}
var App = class _App {
  /** The combobox listbox popup. */
  listbox = viewChild(
    Listbox,
    ...ngDevMode ? [{ debugName: "listbox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The options available in the listbox. */
  selectedValues = signal(
    [],
    ...ngDevMode ? [{ debugName: "selectedValues" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The icon that is displayed in the combobox. */
  displayIcon = computed(
    () => {
      const values = this.selectedValues();
      const label = this.labels.find((label2) => label2.value === values[0]);
      return label ? label.icon : "";
    },
    ...ngDevMode ? [{ debugName: "displayIcon" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The string that is displayed in the combobox. */
  displayValue = computed(
    () => {
      const values = this.selectedValues();
      if (values.length === 0) {
        return "Select a label";
      }
      if (values.length === 1) {
        return values[0];
      }
      return `${values[0]} + ${values.length - 1} more`;
    },
    ...ngDevMode ? [{ debugName: "displayValue" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The labels that are available for selection. */
  labels = [
    { value: "Important", icon: "label" },
    { value: "Starred", icon: "star" },
    { value: "Work", icon: "work" },
    { value: "Personal", icon: "person" },
    { value: "To Do", icon: "checklist" },
    { value: "Later", icon: "schedule" },
    { value: "Read", icon: "menu_book" },
    { value: "Travel", icon: "flight" }
  ];
  /** Whether the popup is expanded. */
  popupExpanded = signal(
    false,
    ...ngDevMode ? [{ debugName: "popupExpanded" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    afterRenderEffect(() => {
      this.listbox()?.scrollActiveItemIntoView();
    });
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root", 3, "theme", "icons-retro"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.listbox, Listbox, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 10, vars: 8, consts: [["combobox", "ngCombobox"], ["listbox", "ngListbox"], ["ngCombobox", "", 1, "select", 3, "expandedChange", "expanded", "preserveContent"], [1, "combobox-label"], ["translate", "no", "aria-hidden", "true", 1, "selected-label-icon", "material-symbols-outlined"], [1, "selected-label-text"], ["translate", "no", "aria-hidden", "true", 1, "example-arrow", "material-symbols-outlined"], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], ["ngComboboxPopup", "", 3, "combobox"], [1, "example-popup-container"], ["ngListbox", "", "ngComboboxWidget", "", "focusMode", "activedescendant", "selectionMode", "explicit", 3, "valueChange", "multi", "tabindex", "value", "activeDescendant"], ["ngOption", "", 3, "value", "label"], ["translate", "no", "aria-hidden", "true", 1, "example-option-icon", "material-symbols-outlined"], [1, "example-option-text"], ["translate", "no", "aria-hidden", "true", 1, "example-option-check", "material-symbols-outlined"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2, 0);
      \u0275\u0275twoWayListener("expandedChange", function App_Template_div_expandedChange_0_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(2, "span", 3)(3, "span", 4);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "span", 6);
      \u0275\u0275text(8, "arrow_drop_down");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, App_ng_template_9_Template, 1, 1, "ng-template", 7);
    }
    if (rf & 2) {
      const combobox_r6 = \u0275\u0275reference(1);
      \u0275\u0275twoWayProperty("expanded", ctx.popupExpanded);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.displayIcon());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.displayValue());
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(6, _c0, combobox_r6.element))("cdkConnectedOverlayOpen", ctx.popupExpanded());
    }
  }, dependencies: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, CdkConnectedOverlay], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: color-mix(in srgb, var(--%NS%hot-pink) 80%, var(--%NS%page-background));\n  --%NS%retro-pressed-tint: #fbfbfb;\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n.docs-dark-mode[_nghost-%COMP%], .docs-dark-mode   [_nghost-%COMP%] {\n  --%NS%retro-pressed-tint: #151417;\n}\n.select[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  color: var(--%NS%page-background);\n  background-color: var(--%NS%hot-pink);\n  box-shadow: var(--%NS%retro-clickable-shadow);\n  height: 2.5rem;\n  padding: 0 4.5rem;\n  cursor: pointer;\n  box-sizing: border-box;\n  width: 22rem;\n  user-select: none;\n  -webkit-user-select: none;\n  outline: none;\n}\n.select[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  user-select: none;\n  -webkit-user-select: none;\n}\n.select[_ngcontent-%COMP%]:hover, \n.select[_ngcontent-%COMP%]:focus, \n.select[_ngcontent-%COMP%]:focus-within {\n  transform: translate(1px, 1px);\n}\n.select[_ngcontent-%COMP%]:active {\n  transform: translate(4px, 4px);\n  box-shadow: var(--%NS%retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--%NS%retro-button-color) 60%, var(--%NS%retro-pressed-tint));\n}\n.select[aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: default;\n}\n.selected-label-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n}\n.select[aria-expanded=false][_ngcontent-%COMP%]:focus, \n.select[aria-expanded=false][_ngcontent-%COMP%]:focus-within {\n  outline-offset: 8px;\n  outline: 4px dashed var(--%NS%hot-pink);\n}\n.combobox-label[_ngcontent-%COMP%] {\n  gap: 1rem;\n  left: 1rem;\n  display: flex;\n  position: absolute;\n  align-items: center;\n  pointer-events: none;\n}\n.example-arrow[_ngcontent-%COMP%] {\n  right: 1rem;\n  position: absolute;\n  pointer-events: none;\n  transition: transform 150ms ease-in-out;\n}\n.select[aria-expanded=true][_ngcontent-%COMP%]   .example-arrow[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.example-popup-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem;\n  margin-top: 20px;\n  box-shadow: var(--%NS%retro-flat-shadow);\n  background-color: var(--%NS%septenary-contrast);\n  max-height: 11rem;\n  box-sizing: border-box;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_smoothPopupOpen 150ms ease-out forwards;\n  transform-origin: top;\n}\n@keyframes _ngcontent-%COMP%_smoothPopupOpen {\n  0% {\n    max-height: 0;\n    opacity: 0;\n  }\n  16.7% {\n    opacity: 1;\n  }\n  100% {\n    max-height: 11rem;\n    opacity: 1;\n  }\n}\n.example-popup-container.closing[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_smoothPopupClose 150ms ease-in forwards;\n}\n@keyframes _ngcontent-%COMP%_smoothPopupClose {\n  0% {\n    max-height: 11rem;\n    opacity: 1;\n  }\n  100% {\n    max-height: 0;\n    opacity: 0;\n  }\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0 1rem;\n  font-size: 0.6rem;\n  min-height: 2.25rem;\n  outline: none;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--%NS%hot-pink);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 5%, transparent);\n}\n.example-option-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  padding-right: 1rem;\n}\n[ngOption][_ngcontent-%COMP%]:not([aria-selected=true])   .example-option-check[_ngcontent-%COMP%] {\n  display: none;\n}\n.example-option-icon[_ngcontent-%COMP%], \n.example-option-check[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.example-option-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: 'app-root:not([theme="icons-retro"])', imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule], template: `<div
  #combobox="ngCombobox"
  ngCombobox
  [(expanded)]="popupExpanded"
  [preserveContent]="true"
  class="select"
>
  <span class="combobox-label">
    <span class="selected-label-icon material-symbols-outlined" translate="no" aria-hidden="true">{{
      displayIcon()
    }}</span>
    <span class="selected-label-text">{{ displayValue() }}</span>
  </span>
  <span class="example-arrow material-symbols-outlined" translate="no" aria-hidden="true"
    >arrow_drop_down</span
  >
</div>

<ng-template
  [cdkConnectedOverlay]="{origin: combobox.element, usePopover: 'inline', matchWidth: true}"
  [cdkConnectedOverlayOpen]="popupExpanded()"
>
  <ng-template ngComboboxPopup [combobox]="combobox">
    <div class="example-popup-container">
      <div
        #listbox="ngListbox"
        ngListbox
        [multi]="true"
        ngComboboxWidget
        focusMode="activedescendant"
        [tabindex]="-1"
        selectionMode="explicit"
        [(value)]="selectedValues"
        [activeDescendant]="listbox.activeDescendant()"
      >
        @for (label of labels; track label.value) {
          <div ngOption [value]="label.value" [label]="label.value">
            <span
              class="example-option-icon material-symbols-outlined"
              translate="no"
              aria-hidden="true"
              >{{ label.icon }}</span
            >
            <span class="example-option-text">{{ label.value }}</span>
            <span
              class="example-option-check material-symbols-outlined"
              translate="no"
              aria-hidden="true"
              >check</span
            >
          </div>
        }
      </div>
    </div>
  </ng-template>
</ng-template>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/multiselect/src/icons/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--hot-pink) 80%, var(--page-background));\n  --retro-pressed-tint: #fbfbfb;\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n:host-context(.docs-dark-mode) {\n  --retro-pressed-tint: #151417;\n}\n.select {\n  display: flex;\n  position: relative;\n  align-items: center;\n  color: var(--page-background);\n  background-color: var(--hot-pink);\n  box-shadow: var(--retro-clickable-shadow);\n  height: 2.5rem;\n  padding: 0 4.5rem;\n  cursor: pointer;\n  box-sizing: border-box;\n  width: 22rem;\n  user-select: none;\n  -webkit-user-select: none;\n  outline: none;\n}\n.select span {\n  user-select: none;\n  -webkit-user-select: none;\n}\n.select:hover,\n.select:focus,\n.select:focus-within {\n  transform: translate(1px, 1px);\n}\n.select:active {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--retro-pressed-tint));\n}\n.select[aria-disabled=true] {\n  opacity: 0.6;\n  cursor: default;\n}\n.selected-label-icon {\n  font-size: 1.25rem;\n}\n.select[aria-expanded=false]:focus,\n.select[aria-expanded=false]:focus-within {\n  outline-offset: 8px;\n  outline: 4px dashed var(--hot-pink);\n}\n.combobox-label {\n  gap: 1rem;\n  left: 1rem;\n  display: flex;\n  position: absolute;\n  align-items: center;\n  pointer-events: none;\n}\n.example-arrow {\n  right: 1rem;\n  position: absolute;\n  pointer-events: none;\n  transition: transform 150ms ease-in-out;\n}\n.select[aria-expanded=true] .example-arrow {\n  transform: rotate(180deg);\n}\n.example-popup-container {\n  width: 100%;\n  padding: 0.5rem;\n  margin-top: 20px;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--septenary-contrast);\n  max-height: 11rem;\n  box-sizing: border-box;\n  overflow: hidden;\n  animation: smoothPopupOpen 150ms ease-out forwards;\n  transform-origin: top;\n}\n@keyframes smoothPopupOpen {\n  0% {\n    max-height: 0;\n    opacity: 0;\n  }\n  16.7% {\n    opacity: 1;\n  }\n  100% {\n    max-height: 11rem;\n    opacity: 1;\n  }\n}\n.example-popup-container.closing {\n  animation: smoothPopupClose 150ms ease-in forwards;\n}\n@keyframes smoothPopupClose {\n  0% {\n    max-height: 11rem;\n    opacity: 1;\n  }\n  100% {\n    max-height: 0;\n    opacity: 0;\n  }\n}\n[ngListbox] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0 1rem;\n  font-size: 0.6rem;\n  min-height: 2.25rem;\n  outline: none;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n[ngOption][aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n.example-option-icon {\n  font-size: 1.25rem;\n  padding-right: 1rem;\n}\n[ngOption]:not([aria-selected=true]) .example-option-check {\n  display: none;\n}\n.example-option-icon,\n.example-option-check {\n  font-size: 0.9rem;\n}\n.example-option-text {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/multiselect/src/icons/retro/app/app.ts", lineNumber: 12 });
})();
export {
  App
};
//# debugId=06367c90-e0d5-55af-baa8-0fc1b994e475
//# sourceMappingURL=chunk-EMLEKSCK.js.map
