import {
  FormField,
  email,
  form,
  required,
  submit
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
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/signal-forms/src/login-validation-complete/app/app.ts
init_core();
init_core();
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
function App_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(error_r1.message);
  }
}
function App_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 2);
    \u0275\u0275repeaterCreate(1, App_Conditional_5_For_2_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.loginForm.email().errors());
  }
}
function App_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(error_r3.message);
  }
}
function App_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 2);
    \u0275\u0275repeaterCreate(1, App_Conditional_10_For_2_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.loginForm.password().errors());
  }
}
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
  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: "Email is required" });
    email(schemaPath.email, { message: "Enter a valid email address" });
    required(schemaPath.password, { message: "Password is required" });
  });
  onSubmit(event) {
    event.preventDefault();
    submit(this.loginForm, {
      action: async () => {
        const credentials = this.loginModel();
        console.log("Logging in with:", credentials);
      }
    });
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 13, vars: 5, consts: [[3, "submit"], ["type", "email", 3, "formField"], [1, "error-list"], ["type", "password", 3, "formField"], ["type", "submit", 3, "disabled"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form", 0);
      \u0275\u0275listener("submit", function App_Template_form_submit_0_listener($event) {
        return ctx.onSubmit($event);
      });
      \u0275\u0275elementStart(1, "div")(2, "label");
      \u0275\u0275text(3, " Email: ");
      \u0275\u0275elementStart(4, "input", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(5, App_Conditional_5_Template, 3, 0, "ul", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div")(7, "label");
      \u0275\u0275text(8, " Password: ");
      \u0275\u0275elementStart(9, "input", 3);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(10, App_Conditional_10_Template, 3, 0, "ul", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 4);
      \u0275\u0275text(12, "Log In");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.loginForm.email);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loginForm.email().touched() && ctx.loginForm.email().invalid() ? 5 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.loginForm.password);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loginForm.password().touched() && ctx.loginForm.password().invalid() ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loginForm().invalid());
    }
  }, dependencies: [FormField], styles: ["\nform[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton[_ngcontent-%COMP%]:hover {\n  background-color: #357ae8;\n}\nbutton[_ngcontent-%COMP%]:active {\n  background-color: #2a65c8;\n}\n.error-list[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin: 0;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [FormField], template: '<form (submit)="onSubmit($event)">\n  <div>\n    <label>\n      Email:\n      <input type="email" [formField]="loginForm.email" />\n    </label>\n\n    @if (loginForm.email().touched() && loginForm.email().invalid()) {\n      <ul class="error-list">\n        @for (error of loginForm.email().errors(); track error) {\n          <li>{{ error.message }}</li>\n        }\n      </ul>\n    }\n  </div>\n\n  <div>\n    <label>\n      Password:\n      <input type="password" [formField]="loginForm.password" />\n    </label>\n\n    @if (loginForm.password().touched() && loginForm.password().invalid()) {\n      <ul class="error-list">\n        @for (error of loginForm.password().errors(); track error) {\n          <li>{{ error.message }}</li>\n        }\n      </ul>\n    }\n  </div>\n\n  <button type="submit" [disabled]="loginForm().invalid()">Log In</button>\n</form>\n', styles: ["/* src/content/examples/signal-forms/src/login-validation-complete/app/app.css */\nform {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 400px;\n  padding: 1rem;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    sans-serif;\n}\ndiv {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\nlabel {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  font-weight: 500;\n}\ninput {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n}\ninput:focus {\n  outline: none;\n  border-color: #4285f4;\n}\nbutton {\n  padding: 0.75rem 1.5rem;\n  background-color: #4285f4;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 1rem;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\nbutton:hover {\n  background-color: #357ae8;\n}\nbutton:active {\n  background-color: #2a65c8;\n}\n.error-list {\n  color: red;\n  font-size: 0.875rem;\n  margin: 0.25rem 0 0 0;\n  padding-left: 0;\n  list-style-position: inside;\n}\n.error-list li {\n  margin: 0;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/signal-forms/src/login-validation-complete/app/app.ts", lineNumber: 23 });
})();
export {
  App
};
//# debugId=f2dbec86-a139-55dd-8964-c3acaaaaf223
//# sourceMappingURL=chunk-ZD2GN4J2.js.map
