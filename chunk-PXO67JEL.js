import {
  compatForm
} from "./chunk-IMM5UEPV.js";
import "./chunk-VFPBS7WX.js";
import {
  CompatValidationError,
  FormField
} from "./chunk-4N6MRBFQ.js";
import {
  FormControl,
  Validators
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/signal-forms/src/compat-form-control-integration/app/app.ts
init_core();
init_core();
function App_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage(error_r1));
  }
}
function App_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275repeaterCreate(1, App_Conditional_9_For_2_Template, 2, 1, "p", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.f.password().errors());
  }
}
function enterprisePasswordValidator() {
  return (control) => {
    if (control.value && control.value.length < 8) {
      return { enterprisePassword: { message: "Password must be at least 8 characters." } };
    }
    return null;
  };
}
var App = class _App {
  // 1. Existing legacy control with a specialized validator
  passwordControl = new FormControl("", {
    validators: [Validators.required, enterprisePasswordValidator()],
    nonNullable: true
  });
  // 2. Wrap it inside your form state signal
  user = signal(
    {
      email: "",
      password: this.passwordControl
      // Nest the legacy control directly
    },
    ...ngDevMode ? [{ debugName: "user" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // 3. Create the form
  f = compatForm(this.user);
  // We have to manually extract values, because JSON pipe can't serialize FormControl
  formValue = computed(
    () => ({
      email: this.f.email().value(),
      password: this.f.password().value()
    }),
    ...ngDevMode ? [{ debugName: "formValue" }] : (
      /* istanbul ignore next */
      []
    )
  );
  errorMessage(error) {
    if (error instanceof CompatValidationError) {
      return error.context?.message ?? error.kind;
    }
    return error.message ?? error.kind;
  }
  constructor() {
    console.log(this.f.email().value());
    console.log(this.f.password().value());
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app"]], decls: 15, vars: 6, consts: [[3, "formField"], ["type", "password", 3, "formField"], [1, "error-list"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form")(1, "div")(2, "label");
      \u0275\u0275text(3, " Email: ");
      \u0275\u0275elementStart(4, "input", 0);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(5, "div")(6, "label");
      \u0275\u0275text(7, " Password: ");
      \u0275\u0275elementStart(8, "input", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, App_Conditional_9_Template, 3, 0, "div", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "h3");
      \u0275\u0275text(11, "Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "pre");
      \u0275\u0275text(13);
      \u0275\u0275pipe(14, "json");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.f.email);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.f.password);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.f.password().touched() && ctx.f.password().invalid() ? 9 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 4, ctx.formValue()));
    }
  }, dependencies: [FormField, JsonPipe], styles: ["\nform[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton[_ngcontent-%COMP%]:hover {\n  background-color: #357ae8;\n}\nbutton[_ngcontent-%COMP%]:active {\n  background-color: #2a65c8;\n}\n.error-list[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app", imports: [FormField, JsonPipe], template: '<form>\n  <div>\n    <label>\n      Email:\n      <input [formField]="f.email" />\n    </label>\n  </div>\n\n  <div>\n    <label>\n      Password:\n      <input [formField]="f.password" type="password" />\n    </label>\n\n    @if (f.password().touched() && f.password().invalid()) {\n      <div class="error-list">\n        @for (error of f.password().errors(); track error) {\n          <p>{{ errorMessage(error) }}</p>\n        }\n      </div>\n    }\n  </div>\n  <h3>Value</h3>\n  <pre>{{ formValue() | json }}</pre>\n</form>\n', styles: ["/* src/content/examples/signal-forms/src/compat-form-control-integration/app/app.css */\nform {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton:hover {\n  background-color: #357ae8;\n}\nbutton:active {\n  background-color: #2a65c8;\n}\n.error-list {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list p {\n  margin: 0;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/signal-forms/src/compat-form-control-integration/app/app.ts", lineNumber: 23 });
})();
export {
  App
};
//# debugId=c9b8930e-6555-596c-8308-b4fbe94b96bf
//# sourceMappingURL=chunk-PXO67JEL.js.map
