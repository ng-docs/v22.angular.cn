import {
  Listbox,
  Option
} from "./chunk-3II5AZHQ.js";
import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget
} from "./chunk-LZBWC2V3.js";
import {
  CdkConnectedOverlay,
  OverlayModule
} from "./chunk-M2TEVLY7.js";
import {
  Component,
  Input,
  Output,
  ViewChild,
  computed,
  forwardRef,
  init_core,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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

// src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.ts
init_core();
init_core();
var _c0 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
function CountrySelector_ng_template_10_ng_template_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function CountrySelector_ng_template_10_ng_template_0_For_5_Template(rf, ctx) {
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
function CountrySelector_ng_template_10_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, CountrySelector_ng_template_10_ng_template_0_Conditional_1_Template, 2, 0, "div", 13);
    \u0275\u0275elementStart(2, "div", 14, 2);
    \u0275\u0275twoWayListener("valueChange", function CountrySelector_ng_template_10_ng_template_0_Template_div_valueChange_2_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedOption, $event) || (ctx_r2.selectedOption = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("click", function CountrySelector_ng_template_10_ng_template_0_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    })("keydown.enter", function CountrySelector_ng_template_10_ng_template_0_Template_div_keydown_enter_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCommit());
    });
    \u0275\u0275repeaterCreate(4, CountrySelector_ng_template_10_ng_template_0_For_5_Template, 5, 3, "div", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const listbox_r5 = \u0275\u0275reference(3);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.filteredCountries().length === 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("tabindex", -1)("activeDescendant", listbox_r5.activeDescendant());
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedOption);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.filteredCountries());
  }
}
function CountrySelector_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CountrySelector_ng_template_10_ng_template_0_Template, 6, 4, "ng-template", 11);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const combobox_r6 = \u0275\u0275reference(6);
    \u0275\u0275property("combobox", combobox_r6);
  }
}
function CountrySelector_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "span", 18);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.errors()[0].message, " ");
  }
}
var CountrySelector = class _CountrySelector {
  combobox = viewChild(
    Combobox,
    ...ngDevMode ? [{ debugName: "combobox" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // FormValueControl implementation
  value = model.required(
    ...ngDevMode ? [{ debugName: "value" }] : (
      /* istanbul ignore next */
      []
    )
  );
  touched = input(
    false,
    ...ngDevMode ? [{ debugName: "touched" }] : (
      /* istanbul ignore next */
      []
    )
  );
  invalid = input(
    false,
    ...ngDevMode ? [{ debugName: "invalid" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errors = input(
    [],
    ...ngDevMode ? [{ debugName: "errors" }] : (
      /* istanbul ignore next */
      []
    )
  );
  touch = output();
  popupExpanded = signal(
    false,
    ...ngDevMode ? [{ debugName: "popupExpanded" }] : (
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
  filteredCountries = computed(
    () => {
      const query = this.value()?.toLowerCase() ?? "";
      return ALL_COUNTRIES.filter((c) => c.toLowerCase().startsWith(query));
    },
    ...ngDevMode ? [{ debugName: "filteredCountries" }] : (
      /* istanbul ignore next */
      []
    )
  );
  onCommit() {
    const selected = this.selectedOption();
    if (selected.length > 0) {
      this.value.set(selected[0]);
    }
    this.touch.emit();
    this.popupExpanded.set(false);
    this.combobox()?.element.focus();
  }
  clear() {
    this.value.set("");
    this.selectedOption.set([]);
    this.popupExpanded.set(false);
  }
  static \u0275fac = function CountrySelector_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CountrySelector)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CountrySelector, selectors: [["country-selector"]], viewQuery: function CountrySelector_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.combobox, Combobox, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { value: [1, "value"], touched: [1, "touched"], invalid: [1, "invalid"], errors: [1, "errors"] }, outputs: { value: "valueChange", touch: "touch" }, decls: 12, vars: 9, consts: [["origin", ""], ["combobox", "ngCombobox"], ["listbox", "ngListbox"], [1, "autocomplete-container"], [1, "autocomplete-input-container"], ["translate", "no", "aria-hidden", "true", 1, "search-icon", "material-symbols-outlined"], ["ngCombobox", "", "placeholder", "Select a country", 1, "autocomplete-input", 3, "input", "expandedChange", "click", "value", "expanded"], ["type", "button", "aria-label", "Clear", 1, "clear-button", 3, "mousedown", "click"], ["translate", "no", "aria-hidden", "true", 1, "clear-icon", "material-symbols-outlined"], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], [1, "error-message"], ["ngComboboxPopup", "", 3, "combobox"], [1, "popup"], [1, "no-results"], ["ngListbox", "", "ngComboboxWidget", "", "focusMode", "activedescendant", "selectionMode", "explicit", 1, "listbox", 3, "valueChange", "click", "keydown.enter", "tabindex", "activeDescendant", "value"], ["ngOption", "", 1, "option", 3, "value", "label"], [1, "option-label"], ["translate", "no", "aria-hidden", "true", 1, "check-icon", "material-symbols-outlined"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined"]], template: function CountrySelector_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4, 0)(3, "span", 5);
      \u0275\u0275text(4, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "input", 6, 1);
      \u0275\u0275listener("input", function CountrySelector_Template_input_input_5_listener($event) {
        return ctx.value.set($event.target.value);
      });
      \u0275\u0275twoWayListener("expandedChange", function CountrySelector_Template_input_expandedChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.popupExpanded, $event) || (ctx.popupExpanded = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("click", function CountrySelector_Template_input_click_5_listener() {
        return ctx.popupExpanded.set(true);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 7);
      \u0275\u0275listener("mousedown", function CountrySelector_Template_button_mousedown_7_listener($event) {
        return $event.preventDefault();
      })("click", function CountrySelector_Template_button_click_7_listener() {
        return ctx.clear();
      });
      \u0275\u0275elementStart(8, "span", 8);
      \u0275\u0275text(9, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, CountrySelector_ng_template_10_Template, 1, 1, "ng-template", 9);
      \u0275\u0275conditionalCreate(11, CountrySelector_Conditional_11_Template, 4, 1, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const origin_r7 = \u0275\u0275reference(2);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("invalid", ctx.touched() && ctx.invalid());
      \u0275\u0275property("value", ctx.value());
      \u0275\u0275twoWayProperty("expanded", ctx.popupExpanded);
      \u0275\u0275advance(5);
      \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(7, _c0, origin_r7))("cdkConnectedOverlayOpen", ctx.popupExpanded());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.touched() && ctx.invalid() && ctx.errors().length > 0 ? 11 : -1);
    }
  }, dependencies: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, CdkConnectedOverlay], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  font-family: var(--%NS%inter-font);\n}\n.autocomplete-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.autocomplete-input-container[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon[_ngcontent-%COMP%] {\n  left: 0.75rem;\n  position: absolute;\n  color: var(--%NS%quaternary-contrast);\n}\n.autocomplete-input[_ngcontent-%COMP%] {\n  width: 13rem;\n  font-size: 1rem;\n  border-radius: 0.25rem;\n  padding: 0.75rem 2.5rem 0.75rem 2.5rem;\n  color: var(--%NS%primary-contrast);\n  outline: none;\n  border: 1px solid var(--%NS%quinary-contrast);\n  background-color: var(--%NS%page-background);\n}\n.autocomplete-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: var(--%NS%hot-pink);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%hot-pink) 20%, transparent);\n}\n.autocomplete-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%quaternary-contrast);\n}\n.popup[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 8px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0.5rem;\n  background-color: var(--%NS%septenary-contrast);\n  font-size: 0.9rem;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n}\n.no-results[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n.listbox[_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n.option[_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n  outline: none;\n}\n.option[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n.option[data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px solid var(--%NS%hot-pink);\n}\n.option[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%hot-pink);\n  background-color: color-mix(in srgb, var(--%NS%hot-pink) 5%, transparent);\n}\n.option[_ngcontent-%COMP%]:not([aria-selected=true])   .check-icon[_ngcontent-%COMP%] {\n  display: none;\n}\n.option-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.check-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.clear-button[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.75rem;\n  width: 2rem;\n  height: 2rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background-color: transparent;\n  border-radius: 0.25rem;\n  cursor: pointer;\n  color: var(--%NS%quaternary-contrast);\n  padding: 0;\n  margin: 0;\n  outline: none;\n  transition: background-color 0.15s ease;\n}\n.clear-button[_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n.clear-button[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%hot-pink);\n  outline-offset: -2px;\n}\n.clear-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n}\n.error-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--%NS%error-color, #e15241);\n  font-size: 0.85rem;\n  margin-top: 6px;\n}\n.error-message[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n.autocomplete-input.invalid[_ngcontent-%COMP%] {\n  border-color: var(--%NS%error-color, #e15241);\n}\n/*# sourceMappingURL=country-selector.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountrySelector, [{
    type: Component,
    args: [{ selector: "country-selector", imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule], template: `<div class="autocomplete-container">
  <div #origin class="autocomplete-input-container">
    <span class="search-icon material-symbols-outlined" translate="no" aria-hidden="true"
      >search</span
    >
    <input
      #combobox="ngCombobox"
      ngCombobox
      class="autocomplete-input"
      [class.invalid]="touched() && invalid()"
      placeholder="Select a country"
      [value]="value()"
      (input)="value.set($any($event.target).value)"
      [(expanded)]="popupExpanded"
      (click)="popupExpanded.set(true)"
    />
    <button
      type="button"
      class="clear-button"
      aria-label="Clear"
      (mousedown)="$event.preventDefault()"
      (click)="clear()"
    >
      <span class="clear-icon material-symbols-outlined" translate="no" aria-hidden="true"
        >close</span
      >
    </button>
  </div>

  <ng-template
    [cdkConnectedOverlay]="{origin, usePopover: 'inline', matchWidth: true}"
    [cdkConnectedOverlayOpen]="popupExpanded()"
  >
    <ng-template ngComboboxPopup [combobox]="combobox">
      <div class="popup">
        @if (filteredCountries().length === 0) {
          <div class="no-results">No results found</div>
        }
        <div
          #listbox="ngListbox"
          ngListbox
          ngComboboxWidget
          class="listbox"
          focusMode="activedescendant"
          selectionMode="explicit"
          [tabindex]="-1"
          [activeDescendant]="listbox.activeDescendant()"
          [(value)]="selectedOption"
          (click)="onCommit()"
          (keydown.enter)="onCommit()"
        >
          @for (country of filteredCountries(); track country) {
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

  @if (touched() && invalid() && errors().length > 0) {
    <div class="error-message">
      <span class="material-symbols-outlined" translate="no" aria-hidden="true">error</span>
      {{ errors()[0].message }}
    </div>
  }
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.css */\n:host {\n  display: block;\n  font-family: var(--inter-font);\n}\n.autocomplete-container {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.autocomplete-input-container {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.material-symbols-outlined {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon {\n  left: 0.75rem;\n  position: absolute;\n  color: var(--quaternary-contrast);\n}\n.autocomplete-input {\n  width: 13rem;\n  font-size: 1rem;\n  border-radius: 0.25rem;\n  padding: 0.75rem 2.5rem 0.75rem 2.5rem;\n  color: var(--primary-contrast);\n  outline: none;\n  border: 1px solid var(--quinary-contrast);\n  background-color: var(--page-background);\n}\n.autocomplete-input:focus-visible {\n  border-color: var(--hot-pink);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--hot-pink) 20%, transparent);\n}\n.autocomplete-input::placeholder {\n  color: var(--quaternary-contrast);\n}\n.popup {\n  width: 100%;\n  margin-top: 8px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0.5rem;\n  background-color: var(--septenary-contrast);\n  font-size: 0.9rem;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n}\n.no-results {\n  padding: 1rem;\n}\n.listbox {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n  outline: none;\n}\n.option {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n  outline: none;\n}\n.option:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n.option[data-active=true] {\n  outline-offset: -2px;\n  outline: 2px solid var(--hot-pink);\n}\n.option[aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n.option:not([aria-selected=true]) .check-icon {\n  display: none;\n}\n.option-label {\n  flex: 1;\n}\n.check-icon {\n  font-size: 0.9rem;\n}\n.clear-button {\n  position: absolute;\n  right: 0.75rem;\n  width: 2rem;\n  height: 2rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background-color: transparent;\n  border-radius: 0.25rem;\n  cursor: pointer;\n  color: var(--quaternary-contrast);\n  padding: 0;\n  margin: 0;\n  outline: none;\n  transition: background-color 0.15s ease;\n}\n.clear-button:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n.clear-button:focus-visible {\n  outline: 2px solid var(--hot-pink);\n  outline-offset: -2px;\n}\n.clear-icon {\n  font-size: 1.25rem;\n}\n.error-message {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--error-color, #e15241);\n  font-size: 0.85rem;\n  margin-top: 6px;\n}\n.error-message span {\n  font-size: 1rem;\n}\n.autocomplete-input.invalid {\n  border-color: var(--error-color, #e15241);\n}\n/*# sourceMappingURL=country-selector.css.map */\n'] }]
  }], null, { combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }], value: [{ type: Input, args: [{ isSignal: true, alias: "value", required: true }] }, { type: Output, args: ["valueChange"] }], touched: [{ type: Input, args: [{ isSignal: true, alias: "touched", required: false }] }], invalid: [{ type: Input, args: [{ isSignal: true, alias: "invalid", required: false }] }], errors: [{ type: Input, args: [{ isSignal: true, alias: "errors", required: false }] }], touch: [{ type: Output, args: ["touch"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CountrySelector, { className: "CountrySelector", filePath: "src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.ts", lineNumber: 13 });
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
  CountrySelector,
  ALL_COUNTRIES
};
//# debugId=d4b039b1-161a-5f59-b745-e61f5c1eef71
//# sourceMappingURL=chunk-3TB6ISPB.js.map
