import {
  slideInAnimation
} from "./chunk-2SERMMDG.js";
import {
  ChildrenOutletContexts,
  RouterLink,
  RouterOutlet
} from "./chunk-6FB4JJDZ.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import "./chunk-2ZKJAIR4.js";
import {
  Component,
  HostBinding,
  init_core,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵsyntheticHostProperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/animations/src/app/app.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  animationsDisabled = false;
  // #enddocregion toggle-app-animations
  // #docregion get-route-animations-data
  contexts = inject(ChildrenOutletContexts);
  getRouteAnimationData() {
    return this.contexts.getContext("primary")?.route?.snapshot?.data?.["animation"];
  }
  // #enddocregion get-route-animations-data
  toggleAnimations() {
    this.animationsDisabled = !this.animationsDisabled;
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], hostVars: 1, hostBindings: function AppComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      \u0275\u0275syntheticHostProperty("@.disabled", ctx.animationsDisabled);
    }
  }, decls: 30, vars: 2, consts: [["type", "checkbox", "id", "animation-toggle", 3, "click", "checked"], ["for", "animation-toggle"], ["id", "home", "routerLink", "/home", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "about", "routerLink", "/about", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "open-close", "routerLink", "/open-close", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "status", "routerLink", "/status", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "toggle", "routerLink", "/toggle", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "enter-leave", "routerLink", "/enter-leave", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "auto", "routerLink", "/auto", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "heroes", "routerLink", "/heroes", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "hero-groups", "routerLink", "/hero-groups", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "insert-remove", "routerLink", "/insert-remove", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"], ["id", "querying", "routerLink", "/querying", "routerLinkActive", "active", "ariaCurrentWhenActive", "page"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1");
      \u0275\u0275text(1, "Animations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "input", 0);
      \u0275\u0275listener("click", function AppComponent_Template_input_click_2_listener() {
        return ctx.toggleAnimations();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "label", 1);
      \u0275\u0275text(4, "Toggle All Animations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "nav")(6, "a", 2);
      \u0275\u0275text(7, "Home");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "a", 3);
      \u0275\u0275text(9, "About");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "a", 4);
      \u0275\u0275text(11, "Open/Close");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "a", 5);
      \u0275\u0275text(13, "Status Slider");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 6);
      \u0275\u0275text(15, "Toggle Animations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "a", 7);
      \u0275\u0275text(17, "Enter/Leave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 8);
      \u0275\u0275text(19, "Auto Calculation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "a", 9);
      \u0275\u0275text(21, "Filter/Stagger");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "a", 10);
      \u0275\u0275text(23, "Hero Groups");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "a", 11);
      \u0275\u0275text(25, "Insert/Remove");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 12);
      \u0275\u0275text(27, "Querying");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div");
      \u0275\u0275element(29, "router-outlet");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("checked", !ctx.animationsDisabled);
      \u0275\u0275advance(26);
      \u0275\u0275property("@routeAnimations", ctx.getRouteAnimationData());
    }
  }, dependencies: [RouterLink, RouterOutlet], styles: ["\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding: 0.7rem;\n}\nh1[_ngcontent-%COMP%] {\n  margin-bottom: 0.3rem;\n}\nform[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\nnav[_ngcontent-%COMP%] {\n  padding-bottom: 3rem;\n}\n/*# sourceMappingURL=app.css.map */"], data: { animation: [
    // #enddocregion decorator
    slideInAnimation
    // #docregion decorator
    // #enddocregion toggle-app-animations, define
    // animation triggers go here
    // #docregion toggle-app-animations, define
  ] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterLink, RouterOutlet], animations: [
      // #enddocregion decorator
      slideInAnimation
      // #docregion decorator
      // #enddocregion toggle-app-animations, define
      // animation triggers go here
      // #docregion toggle-app-animations, define
    ], template: '<h1>Animations</h1>\n\n<input\n  type="checkbox"\n  id="animation-toggle"\n  [checked]="!animationsDisabled"\n  (click)="toggleAnimations()"\n/>\n<label for="animation-toggle">Toggle All Animations</label>\n\n<nav>\n  <a id="home" routerLink="/home" routerLinkActive="active" ariaCurrentWhenActive="page">Home</a>\n  <a id="about" routerLink="/about" routerLinkActive="active" ariaCurrentWhenActive="page">About</a>\n  <a id="open-close" routerLink="/open-close" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Open/Close</a\n  >\n  <a id="status" routerLink="/status" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Status Slider</a\n  >\n  <a id="toggle" routerLink="/toggle" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Toggle Animations</a\n  >\n  <a\n    id="enter-leave"\n    routerLink="/enter-leave"\n    routerLinkActive="active"\n    ariaCurrentWhenActive="page"\n    >Enter/Leave</a\n  >\n  <a id="auto" routerLink="/auto" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Auto Calculation</a\n  >\n  <a id="heroes" routerLink="/heroes" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Filter/Stagger</a\n  >\n  <a\n    id="hero-groups"\n    routerLink="/hero-groups"\n    routerLinkActive="active"\n    ariaCurrentWhenActive="page"\n    >Hero Groups</a\n  >\n  <a\n    id="insert-remove"\n    routerLink="/insert-remove"\n    routerLinkActive="active"\n    ariaCurrentWhenActive="page"\n    >Insert/Remove</a\n  >\n  <a id="querying" routerLink="/querying" routerLinkActive="active" ariaCurrentWhenActive="page"\n    >Querying</a\n  >\n</nav>\n\n<!-- #docregion route-animations-outlet -->\n<div [@routeAnimations]="getRouteAnimationData()">\n  <router-outlet></router-outlet>\n</div>\n<!-- #enddocregion route-animations-outlet -->\n', styles: ["/* src/content/examples/animations/src/app/app.css */\nnav a {\n  padding: 0.7rem;\n}\nh1 {\n  margin-bottom: 0.3rem;\n}\nform {\n  margin-bottom: 2rem;\n}\nnav {\n  padding-bottom: 3rem;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, { animationsDisabled: [{
    type: HostBinding,
    args: ["@.disabled"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/animations/src/app/app.ts", lineNumber: 33 });
})();
export {
  AppComponent
};
//# debugId=b3d235d8-8339-5428-8f1e-55ada554be0b
//# sourceMappingURL=chunk-225Q3AGM.js.map
