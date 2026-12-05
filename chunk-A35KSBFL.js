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
import {
  FormsModule
} from "./chunk-3AATPJ6B.js";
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
  effect,
  forwardRef,
  init_core,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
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

// src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts
init_core();
init_core();
var _c0 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
function App_ng_template_12_ng_template_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_12_ng_template_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "span", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const country_r4 = ctx.$implicit;
    \u0275\u0275property("value", country_r4)("label", country_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(country_r4);
  }
}
function App_ng_template_12_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, App_ng_template_12_ng_template_0_Conditional_1_Template, 2, 0, "div", 13);
    \u0275\u0275elementStart(2, "div", 14, 2);
    \u0275\u0275twoWayListener("valueChange", function App_ng_template_12_ng_template_0_Template_div_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedOption, $event) || (ctx_r2.selectedOption = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("click", function App_ng_template_12_ng_template_0_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    })("keydown.enter", function App_ng_template_12_ng_template_0_Template_div_keydown_enter_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    });
    \u0275\u0275repeaterCreate(4, App_ng_template_12_ng_template_0_For_5_Template, 5, 3, "div", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listbox_r5 = \u0275\u0275reference(3);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.countries().length === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("tabindex", -1)("activeDescendant", listbox_r5.activeDescendant());
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedOption);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.countries());
  }
}
function App_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_12_ng_template_0_Template, 6, 4, "ng-template", 11);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const combobox_r6 = \u0275\u0275reference(6);
    \u0275\u0275property("combobox", combobox_r6);
  }
}
var App = class _App {
  clear() {
    this.query.set("");
    this.selectedOption.set([]);
    this.popupExpanded.set(false);
    this.navigated.set(false);
  }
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
  popupExpanded = signal(
    false,
    ...ngDevMode ? [{ debugName: "popupExpanded" }] : (
      /* istanbul ignore next */
      []
    )
  );
  query = signal(
    "",
    ...ngDevMode ? [{ debugName: "query" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selectedOption = signal(
    [],
    ...ngDevMode ? [{ debugName: "selectedOption" }] : (
      /* istanbul ignore next */
      []
    )
  );
  navigated = signal(
    false,
    ...ngDevMode ? [{ debugName: "navigated" }] : (
      /* istanbul ignore next */
      []
    )
  );
  countries = computed(
    () => ALL_COUNTRIES.filter((country) => country.toLowerCase().startsWith(this.query().toLowerCase())),
    ...ngDevMode ? [{ debugName: "countries" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    afterRenderEffect(() => {
      if (this.combobox()?.expanded() === true) {
        this.listbox()?.scrollActiveItemIntoView();
      }
    });
    effect(() => {
      if (!this.popupExpanded()) {
        this.navigated.set(false);
      }
    });
  }
  onCommit() {
    const selected = this.selectedOption();
    if (selected.length > 0) {
      this.query.set(selected[0]);
    } else {
      this.query.set("");
    }
    this.popupExpanded.set(false);
    this.combobox()?.element.focus();
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root", "theme", "highlight-retro"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.listbox, Listbox, 5)(ctx.combobox, Combobox, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, decls: 13, vars: 8, consts: [["origin", ""], ["combobox", "ngCombobox"], ["listbox", "ngListbox"], [1, "autocomplete-container"], [1, "retro-autocomplete"], ["translate", "no", "aria-hidden", "true", 1, "search-icon", "material-symbols-outlined"], ["ngCombobox", "", "placeholder", "Select a country", 1, "autocomplete-input", 3, "valueChange", "expandedChange", "click", "keydown.arrowdown", "keydown.arrowup", "value", "expanded", "inlineSuggestion"], ["type", "button", "aria-label", "Clear", 1, "clear-button", 3, "mousedown", "click"], ["aria-hidden", "true", 1, "clear-icon"], ["aria-live", "polite", 1, "cdk-visually-hidden"], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], ["ngComboboxPopup", "", 3, "combobox"], [1, "popup"], [1, "no-results"], ["ngListbox", "", "ngComboboxWidget", "", "focusMode", "activedescendant", 1, "listbox", 3, "valueChange", "click", "keydown.enter", "tabindex", "activeDescendant", "value"], ["ngOption", "", 1, "option", 3, "value", "label"], [1, "option-label"], ["translate", "no", "aria-hidden", "true", 1, "check-icon", "material-symbols-outlined"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4, 0)(3, "span", 5);
      \u0275\u0275text(4, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "input", 6, 1);
      \u0275\u0275twoWayListener("valueChange", function App_Template_input_valueChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.query, $event) || (ctx.query = $event);
        return \u0275\u0275resetView($event);
      })("expandedChange", function App_Template_input_expandedChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("click", function App_Template_input_click_5_listener() {
        return ctx.popupExpanded.set(true);
      })("keydown.arrowdown", function App_Template_input_keydown_arrowdown_5_listener() {
        return ctx.navigated.set(true);
      })("keydown.arrowup", function App_Template_input_keydown_arrowup_5_listener() {
        return ctx.navigated.set(true);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 7);
      \u0275\u0275listener("mousedown", function App_Template_button_mousedown_7_listener($event) {
        return $event.preventDefault();
      })("click", function App_Template_button_click_7_listener() {
        return ctx.clear();
      });
      \u0275\u0275elementStart(8, "span", 8);
      \u0275\u0275text(9, "X");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 9);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, App_ng_template_12_Template, 1, 1, "ng-template", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const origin_r7 = \u0275\u0275reference(2);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("value", ctx.query)("expanded", ctx.popupExpanded);
      \u0275\u0275property("inlineSuggestion", ctx.query() || ctx.navigated() ? ctx.selectedOption()[0] : void 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ctx.countries().length === 0 ? "No results found for " + ctx.query() : "", " ");
      \u0275\u0275advance();
      \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(6, _c0, origin_r7))("cdkConnectedOverlayOpen", ctx.popupExpanded());
    }
  }, dependencies: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, CdkConnectedOverlay, FormsModule], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  --%NS%win95-gray: #c0c0c0;\n  --%NS%win95-dark-gray: #808080;\n  --%NS%win95-light: #ffffff;\n  --%NS%win95-shadow: #000000;\n  display: flex;\n  justify-content: center;\n  font-size: 0.6rem;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: #fff;\n  --%NS%retro-shadow-light: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #fff);\n  --%NS%retro-shadow-dark: color-mix(in srgb, var(--%NS%retro-button-color) 90%, #000);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n.autocomplete-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.retro-autocomplete[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  box-shadow: var(--%NS%retro-flat-shadow);\n  background-color: var(--%NS%retro-button-color);\n}\n.retro-autocomplete[_ngcontent-%COMP%]:focus-within {\n  box-shadow: var(--%NS%retro-pressed-shadow);\n}\n.material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon[_ngcontent-%COMP%] {\n  left: 0.75rem;\n  position: absolute;\n  color: #000;\n  z-index: 1;\n}\n.autocomplete-input[_ngcontent-%COMP%] {\n  width: 15rem;\n  font-size: 0.6rem;\n  border-radius: 0;\n  font-family: "Press Start 2P";\n  word-spacing: -5px;\n  padding: 0.75rem 2.5rem 0.75rem 2.5rem;\n  color: #000;\n  border: none;\n  background-color: transparent;\n  box-shadow: none;\n  outline: none;\n}\n.autocomplete-input[_ngcontent-%COMP%]::placeholder {\n  color: #000;\n  opacity: 0.7;\n}\n.popup[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 20px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0;\n  background-color: var(--%NS%septenary-contrast);\n  box-shadow: var(--%NS%retro-flat-shadow);\n}\n.no-results[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n.listbox[_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n.option[_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0;\n  outline: none;\n}\n.option[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n.option[data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--%NS%hot-pink);\n}\n.option[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 5%, transparent);\n}\n.option[_ngcontent-%COMP%]:not([aria-selected=true])   .check-icon[_ngcontent-%COMP%] {\n  display: none;\n}\n.option-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.check-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.75rem;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--%NS%win95-gray);\n  color: var(--%NS%win95-shadow);\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--%NS%win95-light) var(--%NS%win95-dark-gray) var(--%NS%win95-dark-gray) var(--%NS%win95-light);\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow);\n  cursor: pointer;\n  padding: 0;\n  margin: 0;\n  outline: none;\n  font-family: "Press Start 2P";\n  font-size: 0.6rem;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.clear-button[_ngcontent-%COMP%]:hover {\n  background: #e0e0e0;\n  outline: 1px dashed var(--%NS%win95-dark-gray);\n  outline-offset: 1px;\n}\n.clear-button[_ngcontent-%COMP%]:active {\n  border-color: var(--%NS%win95-dark-gray) var(--%NS%win95-light) var(--%NS%win95-light) var(--%NS%win95-dark-gray);\n  box-shadow: 1px 1px 0 var(--%NS%win95-shadow) inset;\n}\n.clear-button[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px dashed var(--%NS%hot-pink);\n  outline-offset: 4px;\n}\n.clear-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: 'app-root[theme="highlight-retro"]', imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, FormsModule], template: `<div class="autocomplete-container">
  <div #origin class="retro-autocomplete">
    <span class="search-icon material-symbols-outlined" translate="no" aria-hidden="true"
      >search</span
    >
    <input
      #combobox="ngCombobox"
      ngCombobox
      class="autocomplete-input"
      placeholder="Select a country"
      [(value)]="query"
      [(expanded)]="popupExpanded"
      (click)="popupExpanded.set(true)"
      (keydown.arrowdown)="navigated.set(true)"
      (keydown.arrowup)="navigated.set(true)"
      [inlineSuggestion]="query() || navigated() ? selectedOption()[0] : undefined"
    />
    <button
      type="button"
      class="clear-button"
      aria-label="Clear"
      (mousedown)="$event.preventDefault()"
      (click)="clear()"
    >
      <span class="clear-icon" aria-hidden="true">X</span>
    </button>
  </div>

  <div aria-live="polite" class="cdk-visually-hidden">
    {{ countries().length === 0 ? 'No results found for ' + query() : '' }}
  </div>

  <ng-template
    [cdkConnectedOverlay]="{origin, usePopover: 'inline', matchWidth: true}"
    [cdkConnectedOverlayOpen]="popupExpanded()"
  >
    <ng-template ngComboboxPopup [combobox]="combobox">
      <div class="popup">
        @if (countries().length === 0) {
          <div class="no-results">No results found</div>
        }
        <div
          #listbox="ngListbox"
          ngListbox
          ngComboboxWidget
          class="listbox"
          focusMode="activedescendant"
          [tabindex]="-1"
          [activeDescendant]="listbox.activeDescendant()"
          [(value)]="selectedOption"
          (click)="onCommit()"
          (keydown.enter)="onCommit()"
        >
          @for (country of countries(); track country) {
            <div class="option" ngOption [value]="country" [label]="country">
              <span class="option-label">{{ country }}</span>
              <span class="check-icon material-symbols-outlined" translate="no" aria-hidden="true"
                >check</span
              >
            </div>
          }
        </div>
      </div>
    </ng-template>
  </ng-template>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/autocomplete/src/highlight/retro/app/app.css */\n:host {\n  --win95-gray: #c0c0c0;\n  --win95-dark-gray: #808080;\n  --win95-light: #ffffff;\n  --win95-shadow: #000000;\n  display: flex;\n  justify-content: center;\n  font-size: 0.6rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: #fff;\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.autocomplete-container {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.retro-autocomplete {\n  display: flex;\n  position: relative;\n  align-items: center;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--retro-button-color);\n}\n.retro-autocomplete:focus-within {\n  box-shadow: var(--retro-pressed-shadow);\n}\n.material-symbols-outlined {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon {\n  left: 0.75rem;\n  position: absolute;\n  color: #000;\n  z-index: 1;\n}\n.autocomplete-input {\n  width: 15rem;\n  font-size: 0.6rem;\n  border-radius: 0;\n  font-family: "Press Start 2P";\n  word-spacing: -5px;\n  padding: 0.75rem 2.5rem 0.75rem 2.5rem;\n  color: #000;\n  border: none;\n  background-color: transparent;\n  box-shadow: none;\n  outline: none;\n}\n.autocomplete-input::placeholder {\n  color: #000;\n  opacity: 0.7;\n}\n.popup {\n  width: 100%;\n  margin-top: 20px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0;\n  background-color: var(--septenary-contrast);\n  box-shadow: var(--retro-flat-shadow);\n}\n.no-results {\n  padding: 1rem;\n}\n.listbox {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n.option {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0;\n  outline: none;\n}\n.option:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n.option[data-active=true] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n.option[aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n.option:not([aria-selected=true]) .check-icon {\n  display: none;\n}\n.option-label {\n  flex: 1;\n}\n.check-icon {\n  font-size: 0.9rem;\n}\n.clear-button {\n  position: absolute;\n  right: 0.75rem;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--win95-gray);\n  color: var(--win95-shadow);\n  border-style: solid;\n  border-width: 1px;\n  border-color: var(--win95-light) var(--win95-dark-gray) var(--win95-dark-gray) var(--win95-light);\n  box-shadow: 1px 1px 0 var(--win95-shadow);\n  cursor: pointer;\n  padding: 0;\n  margin: 0;\n  outline: none;\n  font-family: "Press Start 2P";\n  font-size: 0.6rem;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.clear-button:hover {\n  background: #e0e0e0;\n  outline: 1px dashed var(--win95-dark-gray);\n  outline-offset: 1px;\n}\n.clear-button:active {\n  border-color: var(--win95-dark-gray) var(--win95-light) var(--win95-light) var(--win95-dark-gray);\n  box-shadow: 1px 1px 0 var(--win95-shadow) inset;\n}\n.clear-button:focus-visible {\n  outline: 2px dashed var(--hot-pink);\n  outline-offset: 4px;\n}\n.clear-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }], combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts", lineNumber: 13 });
})();
var ALL_COUNTRIES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo (Congo-Brazzaville)",
  "Costa Rica",
  "C\xF4te d'Ivoire",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czechia (Czech Republic)",
  "Democratic Republic of the Congo",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  'Eswatini (fmr. "Swaziland")',
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Holy See",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar (formerly Burma)",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine State",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "T\xFCrkiye",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States of America",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe"
];
export {
  App
};
//# debugId=50185830-9345-5b2c-a54f-c0320383335d
//# sourceMappingURL=chunk-A35KSBFL.js.map
