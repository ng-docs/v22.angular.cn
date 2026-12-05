import {
  compatForm
} from "./chunk-IMM5UEPV.js";
import "./chunk-VFPBS7WX.js";
import {
  FormField,
  required
} from "./chunk-4N6MRBFQ.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormGroup,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-3AATPJ6B.js";
import "./chunk-EAGBJZHH.js";
import {
  JsonPipe
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  computed,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/signal-forms/src/compat-form-group-integration/app/app.ts
init_core();
init_core();
function App_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "p");
    \u0275\u0275text(2, "Customer name is required.");
    \u0275\u0275elementEnd()();
  }
}
function App_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "p");
    \u0275\u0275text(2, "Street is required");
    \u0275\u0275elementEnd()();
  }
}
function App_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "p");
    \u0275\u0275text(2, "City is required");
    \u0275\u0275elementEnd()();
  }
}
function App_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "p");
    \u0275\u0275text(2, "Zip Code is required");
    \u0275\u0275elementEnd()();
  }
}
var App = class _App {
  // 1. A legacy address group with its own validation logic
  addressGroup = new FormGroup({
    street: new FormControl("123 Angular Way", Validators.required),
    city: new FormControl("Mountain View", Validators.required),
    zip: new FormControl("94043", Validators.required)
  });
  // 2. Include it in the state like it's a value
  checkoutModel = signal(
    {
      customerName: "",
      shippingAddress: this.addressGroup
    },
    ...ngDevMode ? [{ debugName: "checkoutModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // 3. Create the form
  f = compatForm(this.checkoutModel, (p) => {
    required(p.customerName);
  });
  // We have to manually extract values, because JSON pipe can't serialize FormControl
  formValue = computed(
    () => ({
      customerName: this.f.customerName().value(),
      shippingAddress: this.f.shippingAddress().value()
    }),
    ...ngDevMode ? [{ debugName: "formValue" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    console.log("Customer Name:", this.f.customerName().value());
    console.log("Street:", this.f.shippingAddress().value().street);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app"]], decls: 31, vars: 11, consts: [[3, "formField"], [1, "error-list"], [3, "formControl"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form")(1, "h3");
      \u0275\u0275text(2, "Shipping Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div")(4, "label");
      \u0275\u0275text(5, " Customer Name: ");
      \u0275\u0275elementStart(6, "input", 0);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, App_Conditional_7_Template, 3, 0, "div", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "fieldset")(9, "legend");
      \u0275\u0275text(10, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div")(12, "label");
      \u0275\u0275text(13, " Street: ");
      \u0275\u0275elementStart(14, "input", 2);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(15, App_Conditional_15_Template, 3, 0, "div", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div")(17, "label");
      \u0275\u0275text(18, " City: ");
      \u0275\u0275elementStart(19, "input", 2);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(20, App_Conditional_20_Template, 3, 0, "div", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div")(22, "label");
      \u0275\u0275text(23, " Zip Code: ");
      \u0275\u0275elementStart(24, "input", 2);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(25, App_Conditional_25_Template, 3, 0, "div", 1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "h3");
      \u0275\u0275text(27, "Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "pre");
      \u0275\u0275text(29);
      \u0275\u0275pipe(30, "json");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("formField", ctx.f.customerName);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f.customerName().touched() && ctx.f.customerName().invalid() ? 7 : -1);
      const street_r1 = ctx.f.shippingAddress().control().controls.street;
      \u0275\u0275advance(7);
      \u0275\u0275property("formControl", street_r1);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(street_r1.touched && street_r1.invalid ? 15 : -1);
      const city_r2 = ctx.f.shippingAddress().control().controls.city;
      \u0275\u0275advance(4);
      \u0275\u0275property("formControl", city_r2);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(city_r2.touched && city_r2.invalid ? 20 : -1);
      const zip_r3 = ctx.f.shippingAddress().control().controls.zip;
      \u0275\u0275advance(4);
      \u0275\u0275property("formControl", zip_r3);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(zip_r3.touched && zip_r3.invalid ? 25 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 9, ctx.formValue()));
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormControlDirective, FormField, JsonPipe], styles: ["\nform[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton[_ngcontent-%COMP%]:hover {\n  background-color: #357ae8;\n}\nbutton[_ngcontent-%COMP%]:active {\n  background-color: #2a65c8;\n}\n.error-list[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\nfieldset[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  padding: 10px;\n  margin-top: 15px;\n  border-radius: 4px;\n}\nlegend[_ngcontent-%COMP%] {\n  font-weight: bold;\n  padding: 0 5px;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app", imports: [ReactiveFormsModule, FormField, JsonPipe], template: '<form>\n  <h3>Shipping Details</h3>\n\n  <div>\n    <label>\n      Customer Name:\n      <input [formField]="f.customerName" />\n    </label>\n\n    @if (f.customerName().touched() && f.customerName().invalid()) {\n      <div class="error-list">\n        <p>Customer name is required.</p>\n      </div>\n    }\n  </div>\n\n  <fieldset>\n    <legend>Address</legend>\n\n    @let street = f.shippingAddress().control().controls.street;\n    <div>\n      <label>\n        Street:\n        <input [formControl]="street" />\n      </label>\n      @if (street.touched && street.invalid) {\n        <div class="error-list">\n          <p>Street is required</p>\n        </div>\n      }\n    </div>\n\n    @let city = f.shippingAddress().control().controls.city;\n    <div>\n      <label>\n        City:\n        <input [formControl]="city" />\n      </label>\n      @if (city.touched && city.invalid) {\n        <div class="error-list">\n          <p>City is required</p>\n        </div>\n      }\n    </div>\n\n    @let zip = f.shippingAddress().control().controls.zip;\n    <div>\n      <label>\n        Zip Code:\n        <input [formControl]="zip" />\n      </label>\n      @if (zip.touched && zip.invalid) {\n        <div class="error-list">\n          <p>Zip Code is required</p>\n        </div>\n      }\n    </div>\n  </fieldset>\n  <h3>Value</h3>\n  <pre>{{ formValue() | json }}</pre>\n</form>\n', styles: ["/* src/content/examples/signal-forms/src/compat-form-group-integration/app/app.css */\nform {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton:hover {\n  background-color: #357ae8;\n}\nbutton:active {\n  background-color: #2a65c8;\n}\n.error-list {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list p {\n  margin: 0;\n}\nfieldset {\n  border: 1px solid #ccc;\n  padding: 10px;\n  margin-top: 15px;\n  border-radius: 4px;\n}\nlegend {\n  font-weight: bold;\n  padding: 0 5px;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/signal-forms/src/compat-form-group-integration/app/app.ts", lineNumber: 13 });
})();
export {
  App
};
//# debugId=a83aa752-e2a0-5937-bdf8-0083aa7b4ef2
//# sourceMappingURL=chunk-WHGX6OKO.js.map
