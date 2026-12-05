import {
  Tab,
  TabContent,
  TabList,
  TabPanel,
  Tabs
} from "./chunk-U2ATKCRD.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-5ZEHKLTV.js";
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
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/tabs/src/vertical/app/app.ts
init_core();
init_core();
function App_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 1");
  }
}
function App_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 2");
  }
}
function App_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 3");
  }
}
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 18, vars: 3, consts: [["ngTabs", ""], ["ngTabList", "", "orientation", "vertical", "selectedTab", "movie"], ["ngTab", "", "value", "movie"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined"], ["ngTab", "", "value", "theatres"], ["ngTab", "", "value", "showtimes"], [1, "sliding-window"], ["ngTabPanel", "", "value", "movie", 3, "preserveContent"], ["ngTabContent", ""], ["ngTabPanel", "", "value", "theatres", 3, "preserveContent"], ["ngTabPanel", "", "value", "showtimes", 3, "preserveContent"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "videocam");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 4)(6, "span", 3);
      \u0275\u0275text(7, "theater_comedy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "span", 3);
      \u0275\u0275text(10, "reviews");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 6)(12, "div", 7);
      \u0275\u0275template(13, App_ng_template_13_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 9);
      \u0275\u0275template(15, App_ng_template_15_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 10);
      \u0275\u0275template(17, App_ng_template_17_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
    }
  }, dependencies: [TabList, Tab, Tabs, TabPanel, TabContent], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  font-family: var(--%NS%inter-font);\n  display: flex;\n  justify-content: center;\n}\n[ngTabs][_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 600px;\n  height: 200px;\n  border-radius: 0.5rem;\n  border: 1px solid color-mix(in srgb, var(--%NS%primary-contrast) 10%, transparent);\n  display: flex;\n}\n[ngTabList][_ngcontent-%COMP%] {\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  list-style: none;\n  position: relative;\n  border-right: 1px solid color-mix(in srgb, var(--%NS%primary-contrast) 10%, transparent);\n}\n[ngTab][_ngcontent-%COMP%] {\n  flex: 1;\n  outline: none;\n  width: 80px;\n  cursor: pointer;\n  color: color-mix(in srgb, var(--%NS%primary-contrast) 60%, transparent);\n  display: grid;\n  place-items: center;\n}\n[ngTab][aria-selected=false][_ngcontent-%COMP%]:focus {\n  outline-offset: -8px;\n  border-radius: 0.7rem;\n  outline: 2px solid var(--%NS%bright-blue);\n}\n[ngTab][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%bright-blue) 5%, transparent);\n}\n[ngTab][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%page-background);\n  background-color: var(--%NS%bright-blue);\n  border-top-left-radius: 0.5rem;\n  border-bottom-left-radius: 0.5rem;\n}\n.sliding-window[_ngcontent-%COMP%] {\n  height: 300%;\n  display: flex;\n  flex-direction: column;\n  transition: all 0.2s ease-in-out;\n  flex: 1;\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(1)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateY(0%);\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(2)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateY(-33.333%);\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(3)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateY(-66.666%);\n}\n[ngTabPanel][_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  padding: 1rem;\n  flex: 1;\n}\n[ngTabPanel][_ngcontent-%COMP%]:focus {\n  outline-offset: -4px;\n  border-radius: 0.5rem;\n  outline: 2px solid var(--%NS%bright-blue);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [TabList, Tab, Tabs, TabPanel, TabContent], template: '<div ngTabs>\n  <div ngTabList orientation="vertical" selectedTab="movie">\n    <div ngTab value="movie">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true">videocam</span>\n    </div>\n    <div ngTab value="theatres">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true"\n        >theater_comedy</span\n      >\n    </div>\n    <div ngTab value="showtimes">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true">reviews</span>\n    </div>\n  </div>\n\n  <div class="sliding-window">\n    <div ngTabPanel [preserveContent]="true" value="movie">\n      <ng-template ngTabContent>Panel 1</ng-template>\n    </div>\n\n    <div ngTabPanel [preserveContent]="true" value="theatres">\n      <ng-template ngTabContent>Panel 2</ng-template>\n    </div>\n\n    <div ngTabPanel [preserveContent]="true" value="showtimes">\n      <ng-template ngTabContent>Panel 3</ng-template>\n    </div>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/tabs/src/vertical/app/app.css */\n:host {\n  font-family: var(--inter-font);\n  display: flex;\n  justify-content: center;\n}\n[ngTabs] {\n  overflow: hidden;\n  width: 600px;\n  height: 200px;\n  border-radius: 0.5rem;\n  border: 1px solid color-mix(in srgb, var(--primary-contrast) 10%, transparent);\n  display: flex;\n}\n[ngTabList] {\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  list-style: none;\n  position: relative;\n  border-right: 1px solid color-mix(in srgb, var(--primary-contrast) 10%, transparent);\n}\n[ngTab] {\n  flex: 1;\n  outline: none;\n  width: 80px;\n  cursor: pointer;\n  color: color-mix(in srgb, var(--primary-contrast) 60%, transparent);\n  display: grid;\n  place-items: center;\n}\n[ngTab][aria-selected=false]:focus {\n  outline-offset: -8px;\n  border-radius: 0.7rem;\n  outline: 2px solid var(--bright-blue);\n}\n[ngTab]:hover {\n  background-color: color-mix(in srgb, var(--bright-blue) 5%, transparent);\n}\n[ngTab][aria-selected=true] {\n  color: var(--page-background);\n  background-color: var(--bright-blue);\n  border-top-left-radius: 0.5rem;\n  border-bottom-left-radius: 0.5rem;\n}\n.sliding-window {\n  height: 300%;\n  display: flex;\n  flex-direction: column;\n  transition: all 0.2s ease-in-out;\n  flex: 1;\n}\n[ngTabList]:has([ngTab]:nth-child(1)[aria-selected=true]) ~ .sliding-window {\n  transform: translateY(0%);\n}\n[ngTabList]:has([ngTab]:nth-child(2)[aria-selected=true]) ~ .sliding-window {\n  transform: translateY(-33.333%);\n}\n[ngTabList]:has([ngTab]:nth-child(3)[aria-selected=true]) ~ .sliding-window {\n  transform: translateY(-66.666%);\n}\n[ngTabPanel] {\n  display: grid;\n  place-items: center;\n  padding: 1rem;\n  flex: 1;\n}\n[ngTabPanel]:focus {\n  outline-offset: -4px;\n  border-radius: 0.5rem;\n  outline: 2px solid var(--bright-blue);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/tabs/src/vertical/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=5f828c7e-80de-5e31-a749-5f935331e4cd
//# sourceMappingURL=chunk-PYHYBCWW.js.map
