import {
  FormField,
  form
} from "./chunk-4N6MRBFQ.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/signal-forms/src/login-simple/app/app.ts
init_core();
init_core();
var App = class _App {
  loginModel = signal(
    {
      email: "",
      password: ""
    },
    ...ngDevMode ? [{ debugName: "loginModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loginForm = form(this.loginModel);
  onSubmit(event) {
    event.preventDefault();
    const credentials = this.loginModel();
    console.log("Logging in with:", credentials);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 13, vars: 4, consts: [[3, "submit"], ["type", "email", 3, "formField"], ["type", "password", 3, "formField"], ["type", "submit"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form", 0);
      \u0275\u0275listener("submit", function App_Template_form_submit_0_listener($event) {
        return ctx.onSubmit($event);
      });
      \u0275\u0275elementStart(1, "label");
      \u0275\u0275text(2, " Email: ");
      \u0275\u0275elementStart(3, "input", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "label");
      \u0275\u0275text(5, " Password: ");
      \u0275\u0275elementStart(6, "input", 2);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p");
      \u0275\u0275text(10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 3);
      \u0275\u0275text(12, "Log In");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.loginForm.email);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.loginForm.password);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Hello ", ctx.loginForm.email().value(), "!");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Password length: ", ctx.loginForm.password().value().length);
    }
  }, dependencies: [FormField], styles: ["\nform[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\nlabel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\ninput[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\np[_ngcontent-%COMP%] {\n  margin: 0.5rem 0;\n  color: #666;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [FormField], template: '<form (submit)="onSubmit($event)">\n  <label>\n    Email:\n    <input type="email" [formField]="loginForm.email" />\n  </label>\n\n  <label>\n    Password:\n    <input type="password" [formField]="loginForm.password" />\n  </label>\n\n  <p>Hello {{ loginForm.email().value() }}!</p>\n  <p>Password length: {{ loginForm.password().value().length }}</p>\n\n  <button type="submit">Log In</button>\n</form>\n', styles: ["/* src/content/examples/signal-forms/src/login-simple/app/app.css */\nform {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\nlabel {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\ninput {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\np {\n  margin: 0.5rem 0;\n  color: #666;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/signal-forms/src/login-simple/app/app.ts", lineNumber: 15 });
})();
export {
  App
};
//# debugId=91e86d77-7d6d-5fb7-848b-ad535e549c15
//# sourceMappingURL=chunk-NLB7TBRS.js.map
