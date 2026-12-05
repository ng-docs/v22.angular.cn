import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-3AATPJ6B.js";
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
  untracked2 as untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/combobox/src/dialog/material/app/app.ts
init_core();
init_core();
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _c0 = ["searchInput"];
var _c1 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
function App_ng_template_7_ng_template_0_ng_template_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_7_ng_template_0_ng_template_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    \u0275\u0275property("value", option_r5)("label", option_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r5);
  }
}
function App_ng_template_7_ng_template_0_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275conditionalCreate(1, App_ng_template_7_ng_template_0_ng_template_11_Conditional_1_Template, 2, 0, "div", 17);
    \u0275\u0275elementStart(2, "div", 18, 3);
    \u0275\u0275twoWayListener("valueChange", function App_ng_template_7_ng_template_0_ng_template_11_Template_div_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedCountries, $event) || (ctx_r2.selectedCountries = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("click", function App_ng_template_7_ng_template_0_ng_template_11_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    })("keydown.enter", function App_ng_template_7_ng_template_0_ng_template_11_Template_div_keydown_enter_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    });
    \u0275\u0275repeaterCreate(4, App_ng_template_7_ng_template_0_ng_template_11_For_5_Template, 5, 3, "div", 19, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listbox_r6 = \u0275\u0275reference(3);
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.options().length === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("example-empty", ctx_r2.options().length === 0);
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedCountries);
    \u0275\u0275property("activeDescendant", listbox_r6.activeDescendant());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.options());
  }
}
function App_ng_template_7_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "div", 12)(3, "div", 5)(4, "span", 13);
    \u0275\u0275text(5, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 14, 2);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function App_ng_template_7_ng_template_0_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.searchString, $event) || (ctx_r2.searchString = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.escape", function App_ng_template_7_ng_template_0_Template_input_keydown_escape_6_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onSearchEscape($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 15);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, App_ng_template_7_ng_template_0_ng_template_11_Template, 6, 5, "ng-template", 9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const innerCombobox_r7 = \u0275\u0275reference(7);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.searchString);
    \u0275\u0275property("alwaysExpanded", true);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.options().length === 0 ? "No results found for " + ctx_r2.searchString() : "", " ");
    \u0275\u0275advance();
    \u0275\u0275property("combobox", innerCombobox_r7);
  }
}
function App_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_7_ng_template_0_Template, 12, 4, "ng-template", 9);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const combobox_r8 = \u0275\u0275reference(1);
    \u0275\u0275property("combobox", combobox_r8);
  }
}
var App = class _App {
  listbox = viewChild(
    Listbox,
    ...ngDevMode ? [{ debugName: "listbox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  combobox = viewChild(
    Combobox,
    ...ngDevMode ? [{ debugName: "combobox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchInput = viewChild(
    "searchInput",
    ...ngDevMode ? [{ debugName: "searchInput" }] : (
      /* istanbul ignore next */
      []
    )
  );
  value = signal(
    "",
    ...ngDevMode ? [{ debugName: "value" }] : (
      /* istanbul ignore next */
      []
    )
  );
  searchString = signal(
    "",
    ...ngDevMode ? [{ debugName: "searchString" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedCountries = signal(
    [],
    ...ngDevMode ? [{ debugName: "selectedCountries" }] : (
      /* istanbul ignore next */
      []
    )
  );
  popupExpanded = signal(
    false,
    ...ngDevMode ? [{ debugName: "popupExpanded" }] : (
      /* istanbul ignore next */
      []
    )
  );
  options = computed(
    () => ALL_COUNTRIES.filter((country) => country.toLowerCase().startsWith(this.searchString().toLowerCase())),
    ...ngDevMode ? [{ debugName: "options" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    afterRenderEffect(() => {
      if (this.popupExpanded()) {
        untracked(() => {
          setTimeout(() => {
            this.searchInput()?.nativeElement.focus();
          });
        });
      }
    });
    afterRenderEffect(() => {
      if (this.popupExpanded()) {
        this.listbox()?.scrollActiveItemIntoView();
      }
    });
  }
  onCommit() {
    const selected = this.selectedCountries();
    if (selected.length > 0) {
      this.value.set(selected[0]);
      this.searchString.set("");
      this.popupExpanded.set(false);
      this.combobox()?.element.focus();
    }
  }
  onSearchEscape(event) {
    this.popupExpanded.set(false);
    this.combobox()?.element.focus();
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root", 3, "theme", "basic-material"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.listbox, Listbox, 5)(ctx.combobox, Combobox, 5)(ctx.searchInput, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(3);
    }
  }, decls: 8, vars: 9, consts: [["combobox", "ngCombobox"], ["origin", ""], ["innerCombobox", "ngCombobox", "searchInput", ""], ["listbox", "ngListbox"], ["ngCombobox", "", 1, "example-combobox-container", 3, "expandedChange", "expanded"], [1, "example-combobox-input-container"], ["placeholder", "Select a country...", 1, "example-combobox-input", "example-dialog-input", 3, "value", "readonly", "tabindex"], ["aria-hidden", "true", 1, "material-symbols-outlined", "example-icon", "example-arrow-icon"], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen", "cdkConnectedOverlayDisableClose"], ["ngComboboxPopup", "", 3, "combobox"], [1, "example-popover"], ["ngComboboxWidget", "", 1, "example-dialog"], [1, "example-combobox-container"], ["aria-hidden", "true", 1, "material-symbols-outlined", "example-icon", "example-search-icon"], ["ngCombobox", "", "placeholder", "Search...", 1, "example-combobox-input", 3, "ngModelChange", "keydown.escape", "ngModel", "alwaysExpanded"], ["aria-live", "polite", 1, "cdk-visually-hidden"], [1, "example-popup", "example-popup-no-margin"], [1, "example-no-results"], ["ngListbox", "", "ngComboboxWidget", "", "focusMode", "activedescendant", "tabindex", "-1", "selectionMode", "explicit", 1, "example-listbox", 3, "valueChange", "click", "keydown.enter", "value", "activeDescendant"], ["ngOption", "", 1, "example-option", "example-selectable", "example-stateful", 3, "value", "label"], ["aria-hidden", "true", 1, "material-symbols-outlined", "example-icon", "example-selected-icon"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 4, 0);
      \u0275\u0275twoWayListener("expandedChange", function App_Template_div_expandedChange_0_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(2, "div", 5, 1);
      \u0275\u0275element(4, "input", 6);
      \u0275\u0275elementStart(5, "span", 7);
      \u0275\u0275text(6, "arrow_drop_down");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, App_ng_template_7_Template, 1, 1, "ng-template", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const combobox_r8 = \u0275\u0275reference(1);
      \u0275\u0275twoWayProperty("expanded", ctx.popupExpanded);
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.value())("readonly", true)("tabindex", -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(7, _c1, combobox_r8.element))("cdkConnectedOverlayOpen", ctx.popupExpanded())("cdkConnectedOverlayDisableClose", true);
    }
  }, dependencies: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, CdkConnectedOverlay, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--%NS%inter-font, system-ui, sans-serif);\n  --%NS%border-color: color-mix(in srgb, var(--%NS%full-contrast, #000) 20%, var(--%NS%page-background, #fff));\n}\n.example-combobox-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--%NS%border-color);\n  border-radius: 0.25rem;\n  transition: box-shadow 0.2s ease, border-color 0.2s ease;\n}\n.example-combobox-container[_ngcontent-%COMP%]:has(.example-dialog-input) {\n  width: 15rem;\n  border-radius: 3rem;\n  background-color: var(--%NS%page-background, #ffffff);\n  border: 1px solid var(--%NS%quinary-contrast, #e0e0e0);\n  color: var(--%NS%primary-contrast, #1a1a1a);\n}\n.example-combobox-input-container[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n.example-combobox-input[_ngcontent-%COMP%] {\n  border-radius: 0.25rem;\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem 2.5rem;\n  background-color: var(--%NS%septenary-contrast, #f5f5f5);\n  color: var(--%NS%primary-contrast, #1a1a1a);\n}\n.example-combobox-input[_ngcontent-%COMP%]::-webkit-search-cancel-button, \n.example-combobox-input[_ngcontent-%COMP%]::-webkit-search-decoration {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.example-combobox-input.example-dialog-input[_ngcontent-%COMP%] {\n  cursor: pointer;\n  text-align: left;\n  padding: 0 3.5rem 0 1.5rem;\n  height: 3rem;\n  background-color: transparent;\n  color: inherit;\n  font-weight: 500;\n  border: none;\n  outline: none;\n}\n.example-combobox-container[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%hot-pink);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%hot-pink) 25%, transparent);\n}\n.example-icon[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 24px;\n  color: var(--%NS%primary-contrast, #1a1a1a);\n  -webkit-user-select: none;\n  -moz-user-select: none;\n  user-select: none;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.example-search-icon[_ngcontent-%COMP%] {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.example-arrow-icon[_ngcontent-%COMP%] {\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 1rem;\n  opacity: 0.9;\n  color: var(--%NS%primary-contrast, #1a1a1a);\n  transition: transform 0.2s ease;\n}\n.example-combobox-input[aria-expanded=true][_ngcontent-%COMP%]    + .example-arrow-icon[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.example-popover[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  border: 1px solid var(--%NS%border-color);\n  border-radius: 2rem;\n  background-color: var(--%NS%septenary-contrast, #f5f5f5);\n  overflow: hidden;\n}\n.example-popup[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-block-start: 0;\n  border: none;\n  border-radius: 0;\n  background-color: transparent;\n  max-height: 15rem;\n  height: auto;\n}\n.example-popup.example-popup-no-margin[_ngcontent-%COMP%] {\n  margin-block-start: 0;\n}\n.example-listbox[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n  max-height: 13rem;\n  height: auto;\n  box-sizing: border-box;\n  padding: 0.5rem;\n  gap: 4px;\n  outline: none;\n}\n.example-option[_ngcontent-%COMP%] {\n  cursor: pointer;\n  padding: 0 1.25rem;\n  border-radius: 3rem;\n  min-height: 3rem;\n  box-sizing: border-box;\n  display: flex;\n  overflow: hidden;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  color: var(--%NS%primary-contrast, #1a1a1a);\n}\n.example-selected-icon[_ngcontent-%COMP%] {\n  visibility: hidden;\n  font-size: 0.9rem;\n}\n.example-option[aria-selected=true][_ngcontent-%COMP%]   .example-selected-icon[_ngcontent-%COMP%] {\n  visibility: visible;\n}\n.example-option[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 10%, transparent);\n}\n.example-option[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast, #1a1a1a) 5%, transparent);\n}\n.example-combobox-container[_ngcontent-%COMP%]:not(.no-active-outline):focus-within   [data-active=true][_ngcontent-%COMP%]:not(.no-active-outline), \n.example-option[data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px solid var(--%NS%hot-pink);\n}\n@media (forced-colors: active) {\n  .example-combobox-container[_ngcontent-%COMP%]:not(.no-active-outline):focus-within   [data-active=true][_ngcontent-%COMP%]:not(.no-active-outline), \n   .example-option[data-active=true][_ngcontent-%COMP%] {\n    outline: 2px solid CanvasText;\n  }\n}\n.example-dialog[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 0;\n  background-color: transparent;\n  width: 15rem;\n  box-sizing: border-box;\n}\n.example-dialog[_ngcontent-%COMP%]   .example-combobox-container[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: inherit;\n  box-shadow: none;\n  background-color: transparent;\n  padding: 10px;\n}\n.example-dialog[_ngcontent-%COMP%]   .example-combobox-input-container[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--%NS%border-color);\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n.example-no-results[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n.example-empty[_ngcontent-%COMP%] {\n  position: absolute;\n  visibility: hidden;\n  pointer-events: none;\n  height: 0;\n  width: 0;\n  overflow: hidden;\n}\n.example-dialog-input[disabled][_ngcontent-%COMP%], \n.example-dialog-input[aria-disabled=true][_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n\n\n\n\n\n\n\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: 'app-root:not([theme="basic-material"])', imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, FormsModule], template: `<!--
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 -->

<div
  class="example-combobox-container"
  ngCombobox
  #combobox="ngCombobox"
  [(expanded)]="popupExpanded"
>
  <div #origin class="example-combobox-input-container">
    <input
      class="example-combobox-input example-dialog-input"
      placeholder="Select a country..."
      [value]="value()"
      [readonly]="true"
      [tabindex]="-1"
    />
    <span class="material-symbols-outlined example-icon example-arrow-icon" aria-hidden="true"
      >arrow_drop_down</span
    >
  </div>

  <ng-template
    [cdkConnectedOverlay]="{origin: combobox.element, usePopover: 'inline', matchWidth: true}"
    [cdkConnectedOverlayOpen]="popupExpanded()"
    [cdkConnectedOverlayDisableClose]="true"
  >
    <ng-template ngComboboxPopup [combobox]="combobox">
      <div class="example-popover">
        <div class="example-dialog" ngComboboxWidget>
          <div class="example-combobox-container">
            <!-- Inner Combobox (Editable Search Trigger) -->
            <div class="example-combobox-input-container">
              <span
                class="material-symbols-outlined example-icon example-search-icon"
                aria-hidden="true"
                >search</span
              >
              <input
                ngCombobox
                #innerCombobox="ngCombobox"
                #searchInput
                class="example-combobox-input"
                placeholder="Search..."
                [(ngModel)]="searchString"
                [alwaysExpanded]="true"
                (keydown.escape)="onSearchEscape($event)"
              />
            </div>

            <div aria-live="polite" class="cdk-visually-hidden">
              {{ options().length === 0 ? 'No results found for ' + searchString() : '' }}
            </div>

            <!-- Connected Popup wrapping the options listbox -->
            <ng-template ngComboboxPopup [combobox]="innerCombobox">
              <div class="example-popup example-popup-no-margin">
                @if (options().length === 0) {
                  <div class="example-no-results">No results found</div>
                }
                <div
                  #listbox="ngListbox"
                  ngListbox
                  ngComboboxWidget
                  class="example-listbox"
                  focusMode="activedescendant"
                  tabindex="-1"
                  selectionMode="explicit"
                  [(value)]="selectedCountries"
                  (click)="onCommit()"
                  (keydown.enter)="onCommit()"
                  [activeDescendant]="listbox.activeDescendant()"
                  [class.example-empty]="options().length === 0"
                >
                  @for (option of options(); track option) {
                    <div
                      class="example-option example-selectable example-stateful"
                      ngOption
                      [value]="option"
                      [label]="option"
                    >
                      <span>{{ option }}</span>
                      <span
                        aria-hidden="true"
                        class="material-symbols-outlined example-icon example-selected-icon"
                        >check</span
                      >
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </ng-template>
  </ng-template>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/combobox/src/dialog/material/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font, system-ui, sans-serif);\n  --border-color: color-mix(in srgb, var(--full-contrast, #000) 20%, var(--page-background, #fff));\n}\n.example-combobox-container {\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  transition: box-shadow 0.2s ease, border-color 0.2s ease;\n}\n.example-combobox-container:has(.example-dialog-input) {\n  width: 15rem;\n  border-radius: 3rem;\n  background-color: var(--page-background, #ffffff);\n  border: 1px solid var(--quinary-contrast, #e0e0e0);\n  color: var(--primary-contrast, #1a1a1a);\n}\n.example-combobox-input-container {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n.example-combobox-input {\n  border-radius: 0.25rem;\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem 2.5rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  color: var(--primary-contrast, #1a1a1a);\n}\n.example-combobox-input::-webkit-search-cancel-button,\n.example-combobox-input::-webkit-search-decoration {\n  -webkit-appearance: none;\n  appearance: none;\n}\n.example-combobox-input.example-dialog-input {\n  cursor: pointer;\n  text-align: left;\n  padding: 0 3.5rem 0 1.5rem;\n  height: 3rem;\n  background-color: transparent;\n  color: inherit;\n  font-weight: 500;\n  border: none;\n  outline: none;\n}\n.example-combobox-container:focus-within {\n  border-color: var(--hot-pink);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--hot-pink) 25%, transparent);\n}\n.example-icon {\n  width: 24px;\n  height: 24px;\n  font-size: 24px;\n  color: var(--primary-contrast, #1a1a1a);\n  -webkit-user-select: none;\n  -moz-user-select: none;\n  user-select: none;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.example-search-icon {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.example-arrow-icon {\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 1rem;\n  opacity: 0.9;\n  color: var(--primary-contrast, #1a1a1a);\n  transition: transform 0.2s ease;\n}\n.example-combobox-input[aria-expanded=true] + .example-arrow-icon {\n  transform: rotate(180deg);\n}\n.example-popover {\n  margin: 0;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 2rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  overflow: hidden;\n}\n.example-popup {\n  width: 100%;\n  margin-block-start: 0;\n  border: none;\n  border-radius: 0;\n  background-color: transparent;\n  max-height: 15rem;\n  height: auto;\n}\n.example-popup.example-popup-no-margin {\n  margin-block-start: 0;\n}\n.example-listbox {\n  display: flex;\n  flex-direction: column;\n  overflow: auto;\n  max-height: 13rem;\n  height: auto;\n  box-sizing: border-box;\n  padding: 0.5rem;\n  gap: 4px;\n  outline: none;\n}\n.example-option {\n  cursor: pointer;\n  padding: 0 1.25rem;\n  border-radius: 3rem;\n  min-height: 3rem;\n  box-sizing: border-box;\n  display: flex;\n  overflow: hidden;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  color: var(--primary-contrast, #1a1a1a);\n}\n.example-selected-icon {\n  visibility: hidden;\n  font-size: 0.9rem;\n}\n.example-option[aria-selected=true] .example-selected-icon {\n  visibility: visible;\n}\n.example-option[aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 10%, transparent);\n}\n.example-option:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast, #1a1a1a) 5%, transparent);\n}\n.example-combobox-container:not(.no-active-outline):focus-within [data-active=true]:not(.no-active-outline),\n.example-option[data-active=true] {\n  outline-offset: -2px;\n  outline: 2px solid var(--hot-pink);\n}\n@media (forced-colors: active) {\n  .example-combobox-container:not(.no-active-outline):focus-within [data-active=true]:not(.no-active-outline),\n  .example-option[data-active=true] {\n    outline: 2px solid CanvasText;\n  }\n}\n.example-dialog {\n  position: relative;\n  padding: 0;\n  background-color: transparent;\n  width: 15rem;\n  box-sizing: border-box;\n}\n.example-dialog .example-combobox-container {\n  border: none;\n  border-radius: inherit;\n  box-shadow: none;\n  background-color: transparent;\n  padding: 10px;\n}\n.example-dialog .example-combobox-input-container {\n  border-bottom: 1px solid var(--border-color);\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n.example-no-results {\n  padding: 1rem;\n}\n.example-empty {\n  position: absolute;\n  visibility: hidden;\n  pointer-events: none;\n  height: 0;\n  width: 0;\n  overflow: hidden;\n}\n.example-dialog-input[disabled],\n.example-dialog-input[aria-disabled=true] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n/**\n * @license\n * Copyright Google LLC All Rights Reserved.\n *\n * Use of this source code is governed by an MIT-style license that can be\n * found in the LICENSE file at https://angular.dev/license\n */\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }], combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }], searchInput: [{ type: ViewChild, args: ["searchInput", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/combobox/src/dialog/material/app/app.ts", lineNumber: 29 });
})();
var ALL_COUNTRIES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Brazil",
  "Canada",
  "Egypt",
  "France",
  "Germany",
  "India",
  "Japan",
  "Mexico",
  "United Kingdom",
  "United States of America"
];
export {
  App
};
//# debugId=40a1e46f-901b-5f7e-b784-e383c98ba968
//# sourceMappingURL=chunk-OQLPYKZT.js.map
