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

// src/content/examples/aria/tabs/src/vertical/retro/app/app.ts
init_core();
init_core();
function App_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Line 1");
  }
}
function App_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Line 2");
  }
}
function App_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "Line 3");
  }
}
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 17, vars: 3, consts: [["ngTabs", "", 1, "retro-tabs"], ["ngTabList", "", "orientation", "vertical", "selectedTab", "movie"], ["ngTab", "", "value", "movie"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined"], ["ngTab", "", "value", "theatres"], ["ngTab", "", "value", "showtimes"], ["ngTabPanel", "", "value", "movie", 3, "preserveContent"], ["ngTabContent", ""], ["ngTabPanel", "", "value", "theatres", 3, "preserveContent"], ["ngTabPanel", "", "value", "showtimes", 3, "preserveContent"]], template: function App_Template(rf, ctx) {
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
      \u0275\u0275elementStart(11, "div", 6);
      \u0275\u0275template(12, App_ng_template_12_Template, 1, 0, "ng-template", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 8);
      \u0275\u0275template(14, App_ng_template_14_Template, 1, 0, "ng-template", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 9);
      \u0275\u0275template(16, App_ng_template_16_Template, 1, 0, "ng-template", 7);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("preserveContent", true);
    }
  }, dependencies: [TabList, Tab, Tabs, TabPanel, TabContent], styles: ['@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --%NS%retro-button-color: var(--%NS%bright-blue);\n  --%NS%retro-shadow-light: color-mix(in srgb, #fff 20%, transparent);\n  --%NS%retro-shadow-dark: color-mix(in srgb, #000 20%, transparent);\n  --%NS%retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-flat-shadow:\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-light),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-dark),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    8px 8px 0px 0px var(--%NS%tertiary-contrast);\n  --%NS%retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--%NS%retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--%NS%retro-shadow-light),\n    4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px 4px 0px 0px var(--%NS%tertiary-contrast),\n    -4px 0px 0px 0px var(--%NS%tertiary-contrast),\n    0px -4px 0px 0px var(--%NS%tertiary-contrast),\n    0px 0px 0px 0px var(--%NS%tertiary-contrast);\n}\n[ngTabs][_ngcontent-%COMP%] {\n  width: 500px;\n  display: flex;\n}\n[ngTabList][_ngcontent-%COMP%] {\n  gap: 1rem;\n  display: flex;\n  flex-direction: column;\n}\n[ngTab][_ngcontent-%COMP%] {\n  flex: 1;\n  outline: none;\n  padding: 1rem 1.5rem;\n  cursor: pointer;\n  text-align: center;\n  color: #000;\n  background-color: #fff;\n  box-shadow: var(--%NS%retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngTab][_ngcontent-%COMP%]:focus, \n[ngTab][_ngcontent-%COMP%]:hover {\n  transform: translate(1px, 1px);\n}\n[ngTab][_ngcontent-%COMP%]:focus {\n  outline-offset: 2px;\n  outline: 4px dashed var(--%NS%bright-blue);\n}\n[ngTab][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%bright-blue) 50%, #fff);\n}\n[ngTab][_ngcontent-%COMP%]:active, \n[ngTab][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--%NS%page-background);\n  background-color: var(--%NS%bright-blue);\n  box-shadow: var(--%NS%retro-pressed-shadow);\n  transform: translate(4px, 4px);\n}\n[ngTabPanel][_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 1.5rem;\n  color: #000;\n  background-color: #fff;\n  padding: 1rem;\n  margin-left: 1rem;\n  min-width: 100px;\n  display: grid;\n  place-items: center;\n  box-shadow: var(--%NS%retro-flat-shadow);\n  background: linear-gradient(rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 50%);\n  background-color: color-mix(in srgb, var(--%NS%bright-blue) 10%, #fff);\n  background-size: 100% 4px;\n}\n[ngTabPanel][_ngcontent-%COMP%]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--%NS%bright-blue);\n}\n[ngTabPanel][inert][_ngcontent-%COMP%] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [TabList, Tab, Tabs, TabPanel, TabContent], template: '<div ngTabs class="retro-tabs">\n  <div ngTabList orientation="vertical" selectedTab="movie">\n    <div ngTab value="movie">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true">videocam</span>\n    </div>\n    <div ngTab value="theatres">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true"\n        >theater_comedy</span\n      >\n    </div>\n    <div ngTab value="showtimes">\n      <span class="material-symbols-outlined" translate="no" aria-hidden="true">reviews</span>\n    </div>\n  </div>\n\n  <div ngTabPanel [preserveContent]="true" value="movie">\n    <ng-template ngTabContent>Line 1</ng-template>\n  </div>\n\n  <div ngTabPanel [preserveContent]="true" value="theatres">\n    <ng-template ngTabContent>Line 2</ng-template>\n  </div>\n\n  <div ngTabPanel [preserveContent]="true" value="showtimes">\n    <ng-template ngTabContent>Line 3</ng-template>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/tabs/src/vertical/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: var(--bright-blue);\n  --retro-shadow-light: color-mix(in srgb, #fff 20%, transparent);\n  --retro-shadow-dark: color-mix(in srgb, #000 20%, transparent);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n[ngTabs] {\n  width: 500px;\n  display: flex;\n}\n[ngTabList] {\n  gap: 1rem;\n  display: flex;\n  flex-direction: column;\n}\n[ngTab] {\n  flex: 1;\n  outline: none;\n  padding: 1rem 1.5rem;\n  cursor: pointer;\n  text-align: center;\n  color: #000;\n  background-color: #fff;\n  box-shadow: var(--retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngTab]:focus,\n[ngTab]:hover {\n  transform: translate(1px, 1px);\n}\n[ngTab]:focus {\n  outline-offset: 2px;\n  outline: 4px dashed var(--bright-blue);\n}\n[ngTab]:hover {\n  background-color: color-mix(in srgb, var(--bright-blue) 50%, #fff);\n}\n[ngTab]:active,\n[ngTab][aria-selected=true] {\n  color: var(--page-background);\n  background-color: var(--bright-blue);\n  box-shadow: var(--retro-pressed-shadow);\n  transform: translate(4px, 4px);\n}\n[ngTabPanel] {\n  flex: 1;\n  font-size: 1.5rem;\n  color: #000;\n  background-color: #fff;\n  padding: 1rem;\n  margin-left: 1rem;\n  min-width: 100px;\n  display: grid;\n  place-items: center;\n  box-shadow: var(--retro-flat-shadow);\n  background: linear-gradient(rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 50%);\n  background-color: color-mix(in srgb, var(--bright-blue) 10%, #fff);\n  background-size: 100% 4px;\n}\n[ngTabPanel]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--bright-blue);\n}\n[ngTabPanel][inert] {\n  display: none;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/tabs/src/vertical/retro/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# debugId=c4604ea5-f3f4-57ce-8e2d-88006b44c787
//# sourceMappingURL=chunk-4BZXRV43.js.map
