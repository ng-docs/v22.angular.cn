import {
  Component,
  Input,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/routing-with-urlmatcher/src/app/profile/profile.ts
init_core();
init_core();
var Profile = class _Profile {
  username = input.required(
    ...ngDevMode ? [{ debugName: "username" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function Profile_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Profile)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Profile, selectors: [["app-profile"]], inputs: { username: [1, "username"] }, decls: 2, vars: 1, template: function Profile_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1("Hello ", ctx.username(), "!");
    }
  }, styles: ["\n/*# sourceMappingURL=profile.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Profile, [{
    type: Component,
    args: [{ selector: "app-profile", template: "<p>Hello {{ username() }}!</p>\n", styles: ["/* src/content/examples/routing-with-urlmatcher/src/app/profile/profile.css */\n/*# sourceMappingURL=profile.css.map */\n"] }]
  }], null, { username: [{ type: Input, args: [{ isSignal: true, alias: "username", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Profile, { className: "Profile", filePath: "src/content/examples/routing-with-urlmatcher/src/app/profile/profile.ts", lineNumber: 8 });
})();
export {
  Profile
};
//# debugId=77aa5d9d-980d-5cc7-9068-18b0ae4968ad
//# sourceMappingURL=chunk-AC7DP2FP.js.map
