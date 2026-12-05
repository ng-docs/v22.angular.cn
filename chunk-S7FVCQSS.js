import {
  DefaultValueAccessor,
  EmailValidator,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-3AATPJ6B.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/signal-forms/src/comparison/app/template-driven-forms.ts
init_core();
init_core();
function LoginComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Email is required ");
  }
}
function LoginComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter a valid email address ");
  }
}
function LoginComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275conditionalCreate(1, LoginComponent_Conditional_7_Conditional_1_Template, 1, 0);
    \u0275\u0275conditionalCreate(2, LoginComponent_Conditional_7_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const emailInput_r2 = \u0275\u0275reference(6);
    \u0275\u0275advance();
    \u0275\u0275conditional(emailInput_r2.errors?.["required"] ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(emailInput_r2.errors?.["email"] ? 2 : -1);
  }
}
function LoginComponent_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Password is required ");
  }
}
function LoginComponent_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Password must be at least 8 characters ");
  }
}
function LoginComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275conditionalCreate(1, LoginComponent_Conditional_13_Conditional_1_Template, 1, 0);
    \u0275\u0275conditionalCreate(2, LoginComponent_Conditional_13_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const passwordInput_r3 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275conditional(passwordInput_r3.errors?.["required"] ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(passwordInput_r3.errors?.["minlength"] ? 2 : -1);
  }
}
var LoginComponent = class _LoginComponent {
  email = "";
  password = "";
  onSubmit() {
    const credentials = {
      email: this.email,
      password: this.password
    };
    console.log("Submitting:", credentials);
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 16, vars: 5, consts: [["loginForm", "ngForm"], ["emailInput", "ngModel"], ["passwordInput", "ngModel"], [3, "submit"], ["type", "email", "name", "email", "required", "", "email", "", 3, "ngModelChange", "ngModel"], [1, "error"], ["type", "password", "name", "password", "required", "", "minlength", "8", 3, "ngModelChange", "ngModel"], ["type", "submit", 3, "disabled"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "form", 3, 0);
      \u0275\u0275listener("submit", function LoginComponent_Template_form_submit_0_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(2, "div")(3, "label");
      \u0275\u0275text(4, " Email ");
      \u0275\u0275elementStart(5, "input", 4, 1);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, LoginComponent_Conditional_7_Template, 3, 2, "span", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div")(9, "label");
      \u0275\u0275text(10, " Password ");
      \u0275\u0275elementStart(11, "input", 6, 2);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_11_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(13, LoginComponent_Conditional_13_Template, 3, 2, "span", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 7);
      \u0275\u0275text(15, "Sign In");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const loginForm_r4 = \u0275\u0275reference(1);
      const emailInput_r2 = \u0275\u0275reference(6);
      const passwordInput_r3 = \u0275\u0275reference(12);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275conditional(emailInput_r2.touched && emailInput_r2.invalid ? 7 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275conditional(passwordInput_r3.touched && passwordInput_r3.invalid ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", loginForm_r4.invalid);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, EmailValidator, NgModel, NgForm], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{
      selector: "app-login",
      imports: [FormsModule],
      template: `
    <form #loginForm="ngForm" (submit)="onSubmit()">
      <div>
        <label>
          Email
          <input
            type="email"
            name="email"
            [(ngModel)]="email"
            #emailInput="ngModel"
            required
            email
          />
        </label>
        @if (emailInput.touched && emailInput.invalid) {
          <span class="error">
            @if (emailInput.errors?.['required']) {
              Email is required
            }
            @if (emailInput.errors?.['email']) {
              Enter a valid email address
            }
          </span>
        }
      </div>

      <div>
        <label>
          Password
          <input
            type="password"
            name="password"
            [(ngModel)]="password"
            #passwordInput="ngModel"
            required
            minlength="8"
          />
        </label>
        @if (passwordInput.touched && passwordInput.invalid) {
          <span class="error">
            @if (passwordInput.errors?.['required']) {
              Password is required
            }
            @if (passwordInput.errors?.['minlength']) {
              Password must be at least 8 characters
            }
          </span>
        }
      </div>

      <button type="submit" [disabled]="loginForm.invalid">Sign In</button>
    </form>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/content/examples/signal-forms/src/comparison/app/template-driven-forms.ts", lineNumber: 61 });
})();
export {
  LoginComponent
};
//# debugId=a14b02bf-a1a5-5e3b-8ca3-08d97f8e8a26
//# sourceMappingURL=chunk-S7FVCQSS.js.map
