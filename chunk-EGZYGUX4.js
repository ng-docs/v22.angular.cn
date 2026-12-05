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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/aria/tabs/src/disabled/material/app/app.ts
init_core();
init_core();
function App_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 1");
  }
}
function App_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 2");
  }
}
function App_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Panel 3");
  }
}
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 16, vars: 3, consts: [["ngTabs", "", 1, "material-tabs"], ["ngTabList", "", "selectionMode", "explicit", "selectedTab", "movie"], ["ngTab", "", "value", "movie"], ["ngTab", "", "value", "theatres"], ["ngTab", "", "value", "showtimes", "disabled", ""], [1, "bottom-border"], [1, "sliding-window"], ["ngTabPanel", "", "value", "movie", 3, "preserveContent"], ["ngTabContent", ""], ["ngTabPanel", "", "value", "theatres", 3, "preserveContent"], ["ngTabPanel", "", "value", "showtimes", 3, "preserveContent"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275text(3, "Movie");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275text(5, "Cast");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4);
      \u0275\u0275text(7, "Reviews");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "div", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
      \u0275\u0275template(11, App_ng_template_11_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 9);
      \u0275\u0275template(13, App_ng_template_13_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 10);
      \u0275\u0275template(15, App_ng_template_15_Template, 1, 0, "ng-template", 8);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
    }
  }, dependencies: [TabList, Tab, Tabs, TabPanel, TabContent], styles: ["\n[_nghost-%COMP%] {\n  font-family: var(--%NS%inter-font);\n  display: flex;\n  justify-content: center;\n}\n[ngTabs][_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 600px;\n  border-radius: 0.5rem;\n  background-color: color-mix(in srgb, var(--%NS%bright-blue) 5%, transparent);\n}\n[ngTabList][_ngcontent-%COMP%] {\n  padding: 0;\n  display: flex;\n  list-style: none;\n  position: relative;\n  border-bottom: 1px solid color-mix(in srgb, var(--%NS%primary-contrast) 20%, transparent);\n}\n[ngTab][_ngcontent-%COMP%] {\n  flex: 1;\n  outline: none;\n  padding: 1rem 0;\n  cursor: pointer;\n  text-align: center;\n  color: color-mix(in srgb, var(--%NS%primary-contrast) 60%, transparent);\n}\n[ngTab][aria-disabled=true][_ngcontent-%COMP%] {\n  cursor: default;\n  color: color-mix(in srgb, var(--%NS%primary-contrast) 30%, transparent);\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n[ngTab][_ngcontent-%COMP%]:focus {\n  outline-offset: -8px;\n  border-radius: 0.7rem;\n  outline: 2px solid var(--%NS%bright-blue);\n}\n[ngTab][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%primary-contrast) 5%, transparent);\n}\n[ngTab][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%bright-blue);\n}\n.bottom-border[_ngcontent-%COMP%] {\n  position: absolute;\n  pointer-events: none;\n  left: 0;\n  bottom: 0;\n  height: 3px;\n  width: calc(100% / 3);\n  background-color: var(--%NS%bright-blue);\n  transition: all 0.2s ease-in-out;\n  transform: translateX(0%);\n  border-top-left-radius: 2px;\n  border-top-right-radius: 2px;\n}\n[ngTab][_ngcontent-%COMP%]:nth-child(1)[aria-selected=true]    ~ .bottom-border[_ngcontent-%COMP%] {\n  transform: translateX(0%);\n}\n[ngTab][_ngcontent-%COMP%]:nth-child(2)[aria-selected=true]    ~ .bottom-border[_ngcontent-%COMP%] {\n  transform: translateX(100%);\n}\n[ngTab][_ngcontent-%COMP%]:nth-child(3)[aria-selected=true]    ~ .bottom-border[_ngcontent-%COMP%] {\n  transform: translateX(200%);\n}\n.sliding-window[_ngcontent-%COMP%] {\n  width: 300%;\n  display: flex;\n  transition: all 0.2s ease-in-out;\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(1)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateX(0%);\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(2)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateX(-33.333%);\n}\n[ngTabList][_ngcontent-%COMP%]:has([ngTab]:nth-child(3)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {\n  transform: translateX(-66.666%);\n}\n[ngTabPanel][_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  padding: 1rem;\n  min-height: 100px;\n  flex: 1;\n}\n[ngTabPanel][_ngcontent-%COMP%]:focus {\n  outline-offset: -4px;\n  border-radius: 0.5rem;\n  outline: 2px solid var(--%NS%bright-blue);\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [TabList, Tab, Tabs, TabPanel, TabContent], template: '<div ngTabs class="material-tabs">\n  <div ngTabList selectionMode="explicit" selectedTab="movie">\n    <div ngTab value="movie">Movie</div>\n    <div ngTab value="theatres">Cast</div>\n    <div ngTab value="showtimes" disabled>Reviews</div>\n    <div class="bottom-border"></div>\n  </div>\n\n  <div class="sliding-window">\n    <div ngTabPanel [preserveContent]="true" value="movie">\n      <ng-template ngTabContent>Panel 1</ng-template>\n    </div>\n\n    <div ngTabPanel [preserveContent]="true" value="theatres">\n      <ng-template ngTabContent>Panel 2</ng-template>\n    </div>\n\n    <div ngTabPanel [preserveContent]="true" value="showtimes">\n      <ng-template ngTabContent>Panel 3</ng-template>\n    </div>\n  </div>\n</div>\n', styles: ["/* src/content/examples/aria/tabs/src/disabled/material/app/app.css */\n:host {\n  font-family: var(--inter-font);\n  display: flex;\n  justify-content: center;\n}\n[ngTabs] {\n  overflow: hidden;\n  width: 600px;\n  border-radius: 0.5rem;\n  background-color: color-mix(in srgb, var(--bright-blue) 5%, transparent);\n}\n[ngTabList] {\n  padding: 0;\n  display: flex;\n  list-style: none;\n  position: relative;\n  border-bottom: 1px solid color-mix(in srgb, var(--primary-contrast) 20%, transparent);\n}\n[ngTab] {\n  flex: 1;\n  outline: none;\n  padding: 1rem 0;\n  cursor: pointer;\n  text-align: center;\n  color: color-mix(in srgb, var(--primary-contrast) 60%, transparent);\n}\n[ngTab][aria-disabled=true] {\n  cursor: default;\n  color: color-mix(in srgb, var(--primary-contrast) 30%, transparent);\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngTab]:focus {\n  outline-offset: -8px;\n  border-radius: 0.7rem;\n  outline: 2px solid var(--bright-blue);\n}\n[ngTab]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngTab][aria-selected=true] {\n  color: var(--bright-blue);\n}\n.bottom-border {\n  position: absolute;\n  pointer-events: none;\n  left: 0;\n  bottom: 0;\n  height: 3px;\n  width: calc(100% / 3);\n  background-color: var(--bright-blue);\n  transition: all 0.2s ease-in-out;\n  transform: translateX(0%);\n  border-top-left-radius: 2px;\n  border-top-right-radius: 2px;\n}\n[ngTab]:nth-child(1)[aria-selected=true] ~ .bottom-border {\n  transform: translateX(0%);\n}\n[ngTab]:nth-child(2)[aria-selected=true] ~ .bottom-border {\n  transform: translateX(100%);\n}\n[ngTab]:nth-child(3)[aria-selected=true] ~ .bottom-border {\n  transform: translateX(200%);\n}\n.sliding-window {\n  width: 300%;\n  display: flex;\n  transition: all 0.2s ease-in-out;\n}\n[ngTabList]:has([ngTab]:nth-child(1)[aria-selected=true]) ~ .sliding-window {\n  transform: translateX(0%);\n}\n[ngTabList]:has([ngTab]:nth-child(2)[aria-selected=true]) ~ .sliding-window {\n  transform: translateX(-33.333%);\n}\n[ngTabList]:has([ngTab]:nth-child(3)[aria-selected=true]) ~ .sliding-window {\n  transform: translateX(-66.666%);\n}\n[ngTabPanel] {\n  display: grid;\n  place-items: center;\n  padding: 1rem;\n  min-height: 100px;\n  flex: 1;\n}\n[ngTabPanel]:focus {\n  outline-offset: -4px;\n  border-radius: 0.5rem;\n  outline: 2px solid var(--bright-blue);\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/tabs/src/disabled/material/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=6d0ea5a2-5cba-534b-a6e1-d268d37101d0
//# sourceMappingURL=chunk-EGZYGUX4.js.map
