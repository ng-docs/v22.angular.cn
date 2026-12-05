import {
  Tab,
  TabContent,
  TabList,
  TabPanel,
  Tabs
} from "./chunk-U2ATKCRD.js";
import {
  IS_SEARCH_DIALOG_OPEN,
  IconComponent,
  TextField
} from "./chunk-KO4AI7EC.js";
import "./chunk-VFPBS7WX.js";
import {
  RouterLink
} from "./chunk-6FB4JJDZ.js";
import "./chunk-PHU3FY4P.js";
import "./chunk-3II5AZHQ.js";
import "./chunk-QIFK65DR.js";
import "./chunk-PROTTCHA.js";
import "./chunk-LZBWC2V3.js";
import "./chunk-M2TEVLY7.js";
import "./chunk-Z6IRBTIZ.js";
import "./chunk-PS3SJ3WD.js";
import "./chunk-LJFG5M5Y.js";
import "./chunk-GEJQ4AH7.js";
import "./chunk-FIKDL3HC.js";
import "./chunk-2AEMDRCX.js";
import "./chunk-4N6MRBFQ.js";
import "./chunk-3AATPJ6B.js";
import "./chunk-5ZEHKLTV.js";
import "./chunk-ONY34JCD.js";
import "./chunk-XEPVT4S5.js";
import "./chunk-BGW5QBMJ.js";
import {
  A11yModule
} from "./chunk-VPCJHXHL.js";
import "./chunk-CFGNIXTL.js";
import "./chunk-OQQAJVND.js";
import "./chunk-X7DGVZEI.js";
import "./chunk-EAGBJZHH.js";
import "./chunk-KC2MTLQO.js";
import {
  Component,
  Input,
  ViewChild,
  afterRenderEffect,
  booleanAttribute,
  init_core,
  inject,
  input,
  setClassMetadata,
  setClassMetadataAsync,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefer,
  ɵɵdeferOnIdle,
  ɵɵdefineComponent,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// src/app/features/home/home.component.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var _c0 = ["featuresSection"];
var Home_Defer_40_DepsFn = () => [
  TabContent,
  /* @ts-ignore */
  import("./chunk-IL6IYSQB.js").then((m) => m.SignalsDemo)
];
var Home_Defer_44_DepsFn = () => [
  TabContent,
  /* @ts-ignore */
  import("./chunk-TWQIJKET.js").then((m) => m.ControlFlowExample)
];
var Home_Defer_48_DepsFn = () => [
  TabContent,
  /* @ts-ignore */
  import("./chunk-UAPSYQXJ.js").then((m) => m.DeferrableViewsExample)
];
var Home_Defer_52_DepsFn = () => [
  TabContent,
  /* @ts-ignore */
  import("./chunk-BJZ4SLM6.js").then((m) => m.HydrationExample)
];
function Home_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "h2");
    \u0275\u0275text(2, "\u751F\u4EA7\u529B");
    \u0275\u0275element(3, "br");
    \u0275\u0275text(4, "\u517C\u987E\u53EF\u6269\u5C55\u6027");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "\u7528\u4E8E\u81EA\u4FE1\u5730\u6784\u5EFA\u53EF\u6269\u5C55 Web \u5E94\u7528\u7684\u6846\u67B6");
    \u0275\u0275elementEnd()();
  }
}
function Home_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "img", 54);
    \u0275\u0275elementEnd();
  }
}
function Home_Defer_39_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "adev-signals-demo");
  }
}
function Home_Defer_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Home_Defer_39_ng_template_0_Template, 1, 0, "ng-template", 55);
  }
}
function Home_Defer_43_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "adev-control-flow-example");
  }
}
function Home_Defer_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Home_Defer_43_ng_template_0_Template, 1, 0, "ng-template", 55);
  }
}
function Home_Defer_47_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "adev-defer-example");
  }
}
function Home_Defer_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Home_Defer_47_ng_template_0_Template, 1, 0, "ng-template", 55);
  }
}
function Home_Defer_51_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "adev-hydration-example");
  }
}
function Home_Defer_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Home_Defer_51_ng_template_0_Template, 1, 0, "ng-template", 55);
  }
}
var FEATURE_TAB = {
  signals: "signals",
  controlFlow: "control-flow",
  deferrableViews: "deferrable-views",
  hydration: "hydration"
};
var Home = class _Home {
  /** Bound from the `?uwu` query param, which has an empty string value when present. */
  uwu = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "uwu" } : (
    /* istanbul ignore next */
    {}
  )), { transform: booleanAttribute }));
  displaySearchDialog = inject(IS_SEARCH_DIALOG_OPEN);
  FEATURE_TAB = FEATURE_TAB;
  selectedFeatureTab = signal(
    FEATURE_TAB.signals,
    ...ngDevMode ? [{ debugName: "selectedFeatureTab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  featuresSection = viewChild(
    "featuresSection",
    ...ngDevMode ? [{ debugName: "featuresSection" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    let lastFeatureTab = this.selectedFeatureTab();
    afterRenderEffect({
      read: () => {
        const featureTab = this.selectedFeatureTab();
        if (lastFeatureTab !== featureTab) {
          this.featuresSection()?.nativeElement.scrollIntoView();
          lastFeatureTab = featureTab;
        }
      }
    });
  }
  openSearch() {
    this.displaySearchDialog.set(true);
  }
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["adev-home"]], viewQuery: function Home_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.featuresSection, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { uwu: [1, "uwu"] }, decls: 168, vars: 17, consts: [["home", ""], ["featuresSection", ""], [1, "adev-home"], [1, "logo-section"], [1, "pattern"], [1, "content"], [1, "adev-banner-container"], ["href", "events/v22", "target", "_blank", 1, "adev-banner"], ["tabindex", "-1"], [1, "adev-banner-cta"], [1, "search-field"], ["placeholder", "\u641C\u7D22", 3, "click"], [1, "title"], [1, "uwu"], [1, "learn-angular"], ["href", "#learn-more", 1, "adev-cta"], ["aria-label", "\u5F00\u59CB\u4F7F\u7528", 1, "docs-primary-btn"], [1, "adev-arrow"], [1, "features-section"], ["id", "features"], ["ngTabs", "", 1, "material-tabs"], ["ngTabList", "", "selectionMode", "follow", 3, "selectedTabChange", "selectedTab"], [1, "tab-background"], ["ngTab", "", 3, "value"], [1, "sliding-window"], ["ngTabPanel", "", 3, "preserveContent", "value"], [1, "selling-points"], [1, "cards"], ["routerLink", "/ai/develop-with-ai", 1, "card"], [1, "icon-wrapper"], [1, "card-content"], ["routerLink", "/essentials", 1, "card"], ["routerLink", "/essentials/signals", 1, "card"], ["routerLink", "/overview", 1, "card"], ["id", "performance", 1, "performance-section"], [1, "wrapper"], ["routerLink", "/guide/performance", 1, "docs-primary-btn"], ["id", "learn-more", 1, "explore-section"], [1, "cards-grid"], ["routerLink", "/tutorials/learn-angular", 1, "explore-card"], [1, "emphasis"], [1, "fake-button"], [1, "editor-background"], ["routerLink", "/ai", 1, "explore-card"], [1, "angular-mcp-container"], [1, "mcp-content"], [1, "mcp-label"], [1, "mcp-pills"], [1, "mcp-pill"], ["routerLink", "/overview", 1, "explore-card"], [1, "logo-background"], ["routerLink", "/essentials", 1, "explore-card"], ["id", "bottom", 1, "learn-more-bottom-section"], ["aria-label", "\u4E86\u89E3\u66F4\u591A", "routerLink", "/overview", 1, "docs-primary-btn"], ["src", "assets/images/uwu.png", "alt", "Angular \u5FBD\u6807"], ["ngTabContent", ""]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "main", 2, 0)(2, "section", 3);
      \u0275\u0275element(3, "div", 4);
      \u0275\u0275elementStart(4, "div", 5)(5, "div", 6)(6, "a", 7)(7, "h1", 8);
      \u0275\u0275text(8, "Angular v22 \u6765\u4E86\uFF01");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p", 9);
      \u0275\u0275text(10, "\u26A1 \u63A2\u7D22\u65B0\u7279\u6027");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 10)(12, "docs-text-field", 11);
      \u0275\u0275listener("click", function Home_Template_docs_text_field_click_12_listener() {
        return ctx.openSearch();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(13, Home_Conditional_13_Template, 7, 0, "div", 12)(14, Home_Conditional_14_Template, 2, 0, "div", 13);
      \u0275\u0275elementStart(15, "div", 14)(16, "a", 15)(17, "button", 16);
      \u0275\u0275text(18, "\u5F00\u59CB\u4F7F\u7528");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(19, "div", 17);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "section", 18, 1)(22, "h2", 19);
      \u0275\u0275text(23, "\u771F\u6B63\u80FD\u6EE1\u8DB3\u9700\u6C42");
      \u0275\u0275element(24, "br");
      \u0275\u0275text(25, "\u5E2E\u52A9\u4F60\u89E3\u51B3\u95EE\u9898\u7684\u7279\u6027");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 20)(27, "div", 21);
      \u0275\u0275twoWayListener("selectedTabChange", function Home_Template_div_selectedTabChange_27_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selectedFeatureTab, $event) || (ctx.selectedFeatureTab = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275element(28, "div", 22);
      \u0275\u0275elementStart(29, "div", 23);
      \u0275\u0275text(30, "\u4FE1\u53F7");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 23);
      \u0275\u0275text(32, "\u63A7\u5236\u6D41");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 23);
      \u0275\u0275text(34, "\u53EF\u5EF6\u8FDF\u89C6\u56FE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div", 23);
      \u0275\u0275text(36, "\u6C34\u5408");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "div", 24)(38, "div", 25);
      \u0275\u0275domTemplate(39, Home_Defer_39_Template, 1, 0);
      \u0275\u0275defer(40, 39, Home_Defer_40_DepsFn);
      \u0275\u0275deferOnIdle();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 25);
      \u0275\u0275domTemplate(43, Home_Defer_43_Template, 1, 0);
      \u0275\u0275defer(44, 43, Home_Defer_44_DepsFn);
      \u0275\u0275deferOnIdle();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div", 25);
      \u0275\u0275domTemplate(47, Home_Defer_47_Template, 1, 0);
      \u0275\u0275defer(48, 47, Home_Defer_48_DepsFn);
      \u0275\u0275deferOnIdle();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "div", 25);
      \u0275\u0275domTemplate(51, Home_Defer_51_Template, 1, 0);
      \u0275\u0275defer(52, 51, Home_Defer_52_DepsFn);
      \u0275\u0275deferOnIdle();
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(54, "section", 26)(55, "h2");
      \u0275\u0275text(56, "\u8BA9\u4F60\u80FD\u591F\u6784\u5EFA");
      \u0275\u0275element(57, "br");
      \u0275\u0275text(58, "\u66F4\u667A\u80FD\u3001\u66F4\u5FEB\u901F\u7684");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "div", 27)(60, "a", 28)(61, "div", 29)(62, "docs-icon");
      \u0275\u0275text(63, "auto_awesome");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 30)(65, "h3")(66, "strong");
      \u0275\u0275text(67, "AI \u4E3A\u5148");
      \u0275\u0275elementEnd();
      \u0275\u0275text(68, "\u901A\u8FC7 AI \u52A9\u529B\u5F00\u53D1\u7684\u8D44\u6E90\u548C\u96C6\u6210");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(69, "a", 31)(70, "div", 29)(71, "docs-icon");
      \u0275\u0275text(72, "grid_view");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(73, "div", 30)(74, "h3")(75, "strong");
      \u0275\u0275text(76, "\u65E2\u6709\u4E3B\u5F20\u53C8\u7075\u6D3B\uFF0C");
      \u0275\u0275elementEnd();
      \u0275\u0275text(77, "\u5F97\u76CA\u4E8E Angular \u7EC4\u4EF6\u548C\u4F9D\u8D56\u6CE8\u5165\uFF0C\u65E2\u6709\u7EC4\u7EC7\u53C8\u6A21\u5757\u5316");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(78, "a", 32)(79, "div", 29)(80, "docs-icon");
      \u0275\u0275text(81, "sensors");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(82, "div", 30)(83, "h3")(84, "strong");
      \u0275\u0275text(85, "\u54CD\u5E94\u5F0F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(86, "\u57FA\u4E8E Angular \u4FE1\u53F7\u5B9E\u73B0\u7EC6\u7C92\u5EA6\u54CD\u5E94\u5F0F\u7684\u5FEB\u901F\u72B6\u6001\u66F4\u65B0");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(87, "a", 33)(88, "div", 29)(89, "docs-icon");
      \u0275\u0275text(90, "layers");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "div", 30)(92, "h3")(93, "strong");
      \u0275\u0275text(94, "\u529F\u80FD\u9F50\u5168");
      \u0275\u0275elementEnd();
      \u0275\u0275text(95, "\u901A\u8FC7 Angular \u7684\u7B2C\u4E00\u65B9\u6A21\u5757\uFF08\u8868\u5355\u3001\u8DEF\u7531\u7B49\uFF09\u8BA9\u4E00\u5207\u534F\u540C\u5DE5\u4F5C\u7684\u5E73\u53F0");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(96, "section", 34)(97, "div", 35);
      \u0275\u0275element(98, "div", 4);
      \u0275\u0275elementStart(99, "div", 5)(100, "h2");
      \u0275\u0275text(101, "\u5728\u6027\u80FD\u81F3\u5173\u91CD\u8981\u7684\u5730\u65B9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "h3");
      \u0275\u0275text(103, "\u6DF1\u53D7\u6570\u767E\u4E07\u5F00\u53D1\u8005\u4FE1\u8D56\uFF0C\u7528\u4E8E\u6784\u5EFA\u968F\u56E2\u961F\u89C4\u6A21\u6269\u5C55\u7684\u5FEB\u901F\u3001\u53EF\u9760\u5E94\u7528");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(104, "button", 36);
      \u0275\u0275text(105, "\u5F00\u59CB\u4F7F\u7528");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(106, "section", 37)(107, "div", 12)(108, "h2");
      \u0275\u0275text(109, "\u60F3\u4E86\u89E3\u66F4\u591A\u5173\u4E8E Angular \u7684\u4FE1\u606F\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275element(110, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "div", 38)(112, "a", 39)(113, "div", 30)(114, "p")(115, "span", 40);
      \u0275\u0275text(116, "\u521D\u6B21\u63A5\u89E6 Angular\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(117, " \u8BD5\u8BD5\u6211\u4EEC\u5B8C\u5168\u5728\u6D4F\u89C8\u5668\u4E2D\u8FD0\u884C\u7684\u6559\u7A0B\u8BFE\u7A0B\uFF0C\u8BA9\u4F60\u4EB2\u8EAB\u4F53\u9A8C Angular\u3002 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(118, "span", 41);
      \u0275\u0275text(119, "\u5F00\u59CB\u7F16\u7801");
      \u0275\u0275elementStart(120, "docs-icon");
      \u0275\u0275text(121, "arrow_forward");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(122, "div", 42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(123, "a", 43)(124, "div", 30)(125, "p")(126, "span", 40);
      \u0275\u0275text(127, "\u4F60\u662F LLM \u8FD8\u662F\u5BF9 Angular \u4E2D\u7684 AI \u597D\u5947\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(128, "\u524D\u5F80\u6211\u4EEC\u7684 AI \u90E8\u5206\uFF0C\u67E5\u627E\u63D0\u793A\u3001\u7B56\u7565\u3001\u6700\u4F73\u5B9E\u8DF5\u3001\u793A\u4F8B\u7B49\u3002");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(129, "span", 41);
      \u0275\u0275text(130, "Angular + AI");
      \u0275\u0275elementStart(131, "docs-icon");
      \u0275\u0275text(132, "arrow_forward");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(133, "div", 44)(134, "div", 45)(135, "div", 46);
      \u0275\u0275text(136, "Angular MCP");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(137, "div", 47)(138, "span", 48);
      \u0275\u0275text(139, "get_best_practices");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "span", 48);
      \u0275\u0275text(141, "ai_tutor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "span", 48);
      \u0275\u0275text(143, "find_examples");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(144, "a", 49)(145, "div", 30)(146, "p")(147, "span", 40);
      \u0275\u0275text(148, "\u4E3A\u4EC0\u4E48\u9009\u62E9 Angular\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(149, "\u4E86\u89E3 Angular\u3001\u5B83\u7684\u4F18\u52BF\u4EE5\u53CA\u662F\u5426\u9002\u5408\u4F60\u3002");
      \u0275\u0275elementEnd();
      \u0275\u0275element(150, "div", 50);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(151, "a", 51)(152, "div", 30)(153, "p")(154, "span", 40);
      \u0275\u0275text(155, "\u66F4\u559C\u6B22\u9605\u8BFB\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275text(156, " \u6211\u4EEC\u7684\u57FA\u7840\u6307\u5357\u65E8\u5728\u5E2E\u52A9\u4F60\u5728\u4E00\u676F\u5496\u5561\uFF08\u6216\u8336\uFF09\u7684\u65F6\u95F4\u5185\u7406\u89E3 Angular \u57FA\u7840\u3002 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "span", 41);
      \u0275\u0275text(158, "Angular \u6982\u5FF5");
      \u0275\u0275elementStart(159, "docs-icon");
      \u0275\u0275text(160, "arrow_forward");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(161, "section", 52);
      \u0275\u0275element(162, "div", 4);
      \u0275\u0275elementStart(163, "div", 5)(164, "h2");
      \u0275\u0275text(165, "\u60F3\u4E86\u89E3\u66F4\u591A\u5173\u4E8E Angular \u7684\u4FE1\u606F\uFF1F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(166, "button", 53);
      \u0275\u0275text(167, "\u4E86\u89E3\u66F4\u591A");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275conditional(!ctx.uwu() ? 13 : 14);
      \u0275\u0275advance(4);
      \u0275\u0275attribute("text", "Get Started");
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("selectedTab", ctx.selectedFeatureTab);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.FEATURE_TAB.signals);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.FEATURE_TAB.controlFlow);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.FEATURE_TAB.deferrableViews);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.FEATURE_TAB.hydration);
      \u0275\u0275advance(3);
      \u0275\u0275property("preserveContent", true)("value", ctx.FEATURE_TAB.signals);
      \u0275\u0275advance(4);
      \u0275\u0275property("preserveContent", true)("value", ctx.FEATURE_TAB.controlFlow);
      \u0275\u0275advance(4);
      \u0275\u0275property("preserveContent", true)("value", ctx.FEATURE_TAB.deferrableViews);
      \u0275\u0275advance(4);
      \u0275\u0275property("preserveContent", true)("value", ctx.FEATURE_TAB.hydration);
      \u0275\u0275advance(54);
      \u0275\u0275attribute("text", "Get started");
      \u0275\u0275advance(62);
      \u0275\u0275attribute("text", "Learn more");
    }
  }, dependencies: [
    RouterLink,
    TextField,
    TabList,
    Tab,
    Tabs,
    TabPanel,
    IconComponent,
    A11yModule
  ], styles: [`
[_nghost-%COMP%] {
  width: 100%;
  position: relative;
  display: block;
  --%NS%card-background: var(--%NS%page-background);
  --%NS%pattern-url: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><defs><pattern id='p' patternUnits='userSpaceOnUse' width='72' height='72'><g transform='translate(36 36) rotate(-60)'><line x1='-10' y1='0' x2='10' y2='0' stroke='white' stroke-width='3' stroke-linecap='round'/></g></pattern></defs><rect width='100%' height='100%' fill='url(%23p)'/></svg>");
}
.adev-banner-container[_ngcontent-%COMP%] {
  margin-top: 3rem;
  padding: 0 3rem;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  top: var(--%NS%layout-padding);
  left: calc(var(--%NS%layout-padding) + var(--%NS%primary-nav-width));
  z-index: 1;
}
@media (max-width: 900px) {
  .adev-banner-container[_ngcontent-%COMP%] {
    justify-content: center;
    margin-top: 4rem;
  }
}
@media (max-width: 700px) {
  .adev-banner-container[_ngcontent-%COMP%] {
    margin-top: 1rem;
  }
}
.adev-banner[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 1px solid var(--%NS%senary-contrast);
  background: var(--%NS%page-background);
  border-radius: 0.25rem;
  padding: 10px;
  max-width: 100%;
  width: fit-content;
  box-sizing: border-box;
}
.adev-banner[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], 
.adev-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  display: inline;
  font-size: 0.875rem;
  margin: 0;
  background-image: var(--%NS%red-to-pink-to-purple-horizontal-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  width: fit-content;
  box-shadow: none;
  position: relative;
}
.adev-banner[_ngcontent-%COMP%]   h1.adev-banner-cta[_ngcontent-%COMP%], 
.adev-banner[_ngcontent-%COMP%]   p.adev-banner-cta[_ngcontent-%COMP%] {
  color: var(--%NS%tertiary-contrast);
}
.adev-banner[_ngcontent-%COMP%]   h1.adev-banner-cta[_ngcontent-%COMP%]::after, 
.adev-banner[_ngcontent-%COMP%]   p.adev-banner-cta[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 1px;
  bottom: -2px;
  left: 0;
  background: var(--%NS%red-to-pink-to-purple-horizontal-gradient);
  transform-origin: bottom right;
  transition: transform 0.3s ease;
}
.adev-banner[_ngcontent-%COMP%]:hover   .adev-banner-cta[_ngcontent-%COMP%]::after {
  transform: scaleX(1);
  transform-origin: bottom left;
}
@media (min-width: 901px) {
  section[_ngcontent-%COMP%] {
    padding-left: 7rem;
  }
}
section[_ngcontent-%COMP%] {
  text-align: center;
}
section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  padding: 0 1rem;
  font-size: clamp(1rem, 9vw, 38pt);
}
#features[_ngcontent-%COMP%] {
  margin: 0;
  padding: 2.5rem 1rem;
}
@property --%NS%gradient-angle { syntax: "<angle>"; initial-value: 90deg; inherits: false; }
@keyframes _ngcontent-%COMP%_rotateGradient {
  from {
    --%NS%gradient-angle: 0deg;
  }
  to {
    --%NS%gradient-angle: 360deg;
  }
}
@property --%NS%pulse-inner { syntax: "<percentage>"; initial-value: 20%; inherits: false; }
@property --%NS%pulse-outer { syntax: "<percentage>"; initial-value: 75%; inherits: false; }
@keyframes _ngcontent-%COMP%_pulse {
  0% {
    --%NS%pulse-inner: 30%;
    --%NS%pulse-outer: 75%;
  }
  50% {
    --%NS%pulse-inner: 30%;
    --%NS%pulse-outer: 60%;
  }
  100% {
    --%NS%pulse-inner: 30%;
    --%NS%pulse-outer: 75%;
  }
}
.logo-section[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  flex-direction: column;
  height: min(700px, 100vh);
}
@media (max-width: 775px) {
  .logo-section[_ngcontent-%COMP%] {
    height: min(700px, 100vh - 60px);
  }
}
.logo-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--%NS%pattern-url);
  mask-image: var(--%NS%pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  width: calc(100% - 7rem);
}
@media (max-width: 900px) {
  .logo-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
    width: 100%;
  }
}
.logo-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_rotateGradient 10s linear infinite;
  background:
    conic-gradient(
      from 122deg at 50% 50%,
      transparent 17%,
      #f627e3 25%,
      #6911d2 32%,
      transparent 38%,
      transparent 61%,
      #6911d2 71%,
      #f627e3 81%,
      transparent 91%);
}
.logo-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%]:after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      transparent,
      var(--%NS%page-background));
  bottom: 0;
  height: 50px;
  top: auto;
}
.logo-section[_ngcontent-%COMP%]   .search-field[_ngcontent-%COMP%] {
  display: flex;
}
@media (max-width: 900px) {
  .logo-section[_ngcontent-%COMP%]   .search-field[_ngcontent-%COMP%] {
    display: none;
  }
}
.logo-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.logo-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: clamp(3rem, 6vw, 5rem);
  margin-bottom: 0;
}
.logo-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: clamp(0.5rem, 4vw, 1rem);
  color: var(--%NS%quaternary-contrast);
}
@media (max-width: 900px) {
  .logo-section[_ngcontent-%COMP%] {
    margin-top: 4rem;
  }
}
.logo-section[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  margin-bottom: 5rem;
}
@media (max-width: 775px) {
  .logo-section[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    font-size: 1rem;
  }
}
@media (max-width: 700px) {
  .logo-section[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    font-size: 0.8rem;
  }
}
.logo-section[_ngcontent-%COMP%]   .svg[_ngcontent-%COMP%] {
  fill-rule: evenodd;
  clip-rule: evenodd;
  stroke-linejoin: round;
  stroke-miterlimit: 2;
  color: var(--%NS%primary-contrast);
  max-width: 680px;
}
.logo-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin-top: 0;
  font-size: 1.2rem;
}
@media (max-width: 775px) {
  .logo-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
    font-size: 1rem;
  }
}
.logo-section[_ngcontent-%COMP%]   .uwu[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  width: 50vw;
}
.features-section[_ngcontent-%COMP%]   [ngTabs][_ngcontent-%COMP%] {
  overflow: hidden;
  width: 100%;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%] {
  padding: 4px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  list-style: none;
  position: relative;
  background: var(--%NS%card-background);
  border: 1px solid var(--%NS%quinary-contrast);
  border-radius: 0.5rem;
  width: fit-content;
  margin: 0 auto 2rem;
}
@media (max-width: 700px) {
  .features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%] {
    width: auto;
    margin: 0 0.5rem 1rem;
  }
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]   .tab-background[_ngcontent-%COMP%] {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / 4);
  background-color: var(--%NS%septenary-contrast);
  border-radius: 0.5rem;
  transition: transform 0.2s ease-in-out;
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(2)[aria-selected=true])   .tab-background[_ngcontent-%COMP%] {
  transform: translateX(0%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(3)[aria-selected=true])   .tab-background[_ngcontent-%COMP%] {
  transform: translateX(100%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(4)[aria-selected=true])   .tab-background[_ngcontent-%COMP%] {
  transform: translateX(200%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(5)[aria-selected=true])   .tab-background[_ngcontent-%COMP%] {
  transform: translateX(300%);
}
.features-section[_ngcontent-%COMP%]   [ngTab][_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;
  padding: 0.5rem;
  cursor: pointer;
  color: var(--%NS%tertiary-contrast);
  font-size: 14px;
  border-radius: 0.5rem;
  transition: all 0.2s ease-in-out;
  position: relative;
  z-index: 1;
}
.features-section[_ngcontent-%COMP%]   [ngTab][_ngcontent-%COMP%]:hover {
  color: var(--%NS%primary-contrast);
}
.features-section[_ngcontent-%COMP%]   [ngTab][aria-selected=true][_ngcontent-%COMP%] {
  color: var(--%NS%electric-violet);
}
.features-section[_ngcontent-%COMP%]   .sliding-window[_ngcontent-%COMP%] {
  width: 400%;
  display: flex;
  transition: all 0.2s ease-in-out;
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(2)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {
  transform: translateX(0%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(3)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {
  transform: translateX(-25%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(4)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {
  transform: translateX(-50%);
}
.features-section[_ngcontent-%COMP%]   [ngTabList][_ngcontent-%COMP%]:has(> :nth-child(5)[aria-selected=true])    ~ .sliding-window[_ngcontent-%COMP%] {
  transform: translateX(-75%);
}
.features-section[_ngcontent-%COMP%]   [ngTabPanel][_ngcontent-%COMP%] {
  display: grid;
  place-items: start center;
  padding: 1rem 3rem;
  min-height: 100px;
  width: 25%;
  box-sizing: border-box;
}
@media (max-width: 700px) {
  .features-section[_ngcontent-%COMP%]   [ngTabPanel][_ngcontent-%COMP%] {
    padding: 0.5rem;
  }
}
.two-column-step[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  text-align: left;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;
  background-color: var(--%NS%card-background);
  border: 1px solid var(--%NS%senary-contrast);
  border-radius: 0.5rem;
  padding: 2rem;
}
@media (max-width: 775px) {
  .two-column-step[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
  }
}
.step-description[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.step-description[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {
  font-size: 1.75rem;
}
.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--%NS%secondary-contrast);
}
.step-description[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]   .code[_ngcontent-%COMP%] {
  font-family: monospace;
  background: rgba(128, 128, 128, 0.2);
  padding: 0.1rem 0.3rem;
  border-radius: 0.5rem;
  margin: 0 0.1rem;
}
.step-code[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.selling-points[_ngcontent-%COMP%] {
  max-width: 1440px;
  margin: 0 auto 6rem;
  box-sizing: border-box;
}
.selling-points[_ngcontent-%COMP%]   .cards[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  text-align: left;
  overflow-x: auto;
  margin: 0 1rem;
}
@media (max-width: 900px) {
  .selling-points[_ngcontent-%COMP%]   .cards[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 700px) {
  .selling-points[_ngcontent-%COMP%]   .cards[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.selling-points[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {
  background-color: var(--%NS%card-background);
  border: 1px solid var(--%NS%senary-contrast);
  border-radius: 0.5rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}
.selling-points[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]:hover {
  border-color: var(--%NS%quinary-contrast);
  background: var(--%NS%octonary-contrast);
  cursor: pointer;
}
.selling-points[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%] {
  width: 48px;
  height: 48px;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--%NS%primary-contrast);
  position: relative;
  background:
    linear-gradient(
      90deg,
      var(--%NS%orange-red) 0%,
      var(--%NS%vivid-pink) 50%,
      var(--%NS%electric-violet) 100%);
}
.selling-points[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--%NS%card-background);
  border-radius: calc(0.5rem - 1px);
}
.selling-points[_ngcontent-%COMP%]   .icon-wrapper[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {
  font-size: 24px;
  position: relative;
  z-index: 1;
}
.selling-points[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1rem;
  line-height: 1.5;
  color: var(--%NS%secondary-contrast);
  margin: 0;
}
.selling-points[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: var(--%NS%primary-contrast);
  font-weight: 600;
}
.performance-section[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
}
.performance-section[_ngcontent-%COMP%]   .wrapper[_ngcontent-%COMP%] {
  width: 800px;
  height: 800px;
  position: relative;
  display: flex;
  justify-content: center;
}
@media (max-width: 700px) {
  .performance-section[_ngcontent-%COMP%]   .wrapper[_ngcontent-%COMP%] {
    width: 400px;
    height: 400px;
  }
}
.performance-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--%NS%pattern-url);
  mask-image: var(--%NS%pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  z-index: -1;
  width: 100%;
  background:
    radial-gradient(
      transparent 28%,
      #f627e3 45%,
      #6911d2 55%,
      transparent 69%);
}
@media (max-width: 700px) {
  .performance-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
    opacity: 0.7;
  }
}
.performance-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {
  height: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.performance-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin-bottom: 0;
}
.performance-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 12pt;
  color: var(--%NS%quaternary-contrast);
  max-width: 400px;
  margin: 0 1rem;
}
.performance-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  margin-top: 2rem;
}
.learn-more-bottom-section[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  height: min(500px, 100vh);
}
.learn-more-bottom-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--%NS%pattern-url);
  mask-image: var(--%NS%pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  width: calc(100% - 7rem);
  animation: _ngcontent-%COMP%_pulse 4s ease-in-out infinite;
  background:
    radial-gradient(
      circle at 50% 125%,
      transparent 20%,
      #f627e3 35%,
      #6911d2 55%,
      transparent var(--%NS%pulse-outer));
}
@media (max-width: 900px) {
  .learn-more-bottom-section[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
    width: 100%;
  }
}
.learn-more-bottom-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: auto;
  max-width: 600px;
}
.learn-more-bottom-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin-bottom: 0rem;
}
.learn-more-bottom-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 12pt;
  margin-bottom: 3rem;
}
.learn-more-bottom-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 3rem;
}
.explore-section[_ngcontent-%COMP%] {
  max-width: 1440px;
  margin: 0 auto;
  box-sizing: border-box;
}
.explore-section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {
  position: relative;
  height: clamp(150px, 40vw, 400px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.explore-section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  max-width: 512px;
  z-index: 1;
  position: relative;
}
.explore-section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .pattern[_ngcontent-%COMP%] {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--%NS%pattern-url);
  mask-image: var(--%NS%pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  height: 120%;
  width: 100%;
  animation: _ngcontent-%COMP%_rotateGradient 10s linear infinite;
  background:
    radial-gradient(
      circle at 50% 150%,
      #f627e3 50%,
      #6911d2 66%,
      transparent 75%);
}
.explore-section[_ngcontent-%COMP%]   .cards-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 2rem;
  margin: 0 1rem;
}
@media (max-width: 700px) {
  .explore-section[_ngcontent-%COMP%]   .cards-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  background: var(--%NS%card-background);
  border: 1px solid var(--%NS%senary-contrast);
  border-radius: 1rem;
  overflow: hidden;
  text-decoration: none;
  transition: border-color 0.3s ease;
  height: 100%;
  min-height: 500px;
  position: relative;
  cursor: pointer;
  animation: _ngcontent-%COMP%_rotateGradient 6s linear infinite;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--%NS%card-background);
  border-radius: calc(1rem - 1px);
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]:hover   .fake-button[_ngcontent-%COMP%] {
  background-position: 100% 0%;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]:hover   .fake-button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {
  transform: translateX(4px);
  color: var(--%NS%electric-violet);
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]:hover {
  background:
    linear-gradient(
      var(--%NS%gradient-angle),
      var(--%NS%orange-red) 0%,
      var(--%NS%electric-violet) 39%,
      transparent 81%);
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 2.5rem;
  z-index: 2;
  flex: 1;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: var(--%NS%quaternary-contrast);
  line-height: 1.5;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   .emphasis[_ngcontent-%COMP%] {
  color: var(--%NS%secondary-contrast);
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .fake-button[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--%NS%tertiary-contrast);
  transition: color 0.3s ease;
  background:
    linear-gradient(
      90deg,
      var(--%NS%tertiary-contrast) 0%,
      var(--%NS%tertiary-contrast) 47%,
      var(--%NS%orange-red) 51%,
      var(--%NS%electric-violet) 100%);
  background-size: 200% 100%;
  background-position: 0% 0%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  transition: background-position 0.5s ease;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .fake-button[_ngcontent-%COMP%]   docs-icon[_ngcontent-%COMP%] {
  font-size: 1.2rem;
  color: var(--%NS%tertiary-contrast);
  transition: transform 0.3s ease, color 0.3s ease;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .editor-background[_ngcontent-%COMP%] {
  --%NS%img: url("./media/editor-light.png");
  background-image:
    linear-gradient(
      135deg,
      transparent,
      var(--%NS%card-background)),
    var(--%NS%img);
  position: absolute;
  bottom: 1px;
  right: 1px;
  width: 50%;
  height: clamp(100px, 25vw, 300px);
  background-size: cover;
  border-bottom-right-radius: 1rem;
}
@media (max-width: 700px) {
  .explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .editor-background[_ngcontent-%COMP%] {
    height: 50vw;
  }
}
  .docs-dark-mode .explore-section .explore-card .editor-background {
  --%NS%img: url("./media/editor-dark.png") !important;
}
.explore-section[_ngcontent-%COMP%]   .explore-card[_ngcontent-%COMP%]   .logo-background[_ngcontent-%COMP%] {
  --%NS%logo-svg: url("./media/angular-logo-light.svg");
  background-image: var(--%NS%logo-svg);
  position: absolute;
  bottom: -100px;
  right: -100px;
  width: 490px;
  height: 453px;
}
  .docs-dark-mode .explore-section .explore-card .logo-background {
  --%NS%logo-svg: url("./media/angular-logo-dark.svg") !important;
}
.angular-mcp-container[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: auto;
  border-radius: 1rem;
}
.angular-mcp-container[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    linear-gradient(
      90deg,
      #a800d6 0%,
      #ff266f 50%,
      #ff5c39 100%);
  filter: blur(40px);
  opacity: 0.25;
  transform: scale(0.7);
  transition: all 0.5s ease;
}
.explore-card[_ngcontent-%COMP%]:hover   .angular-mcp-container[_ngcontent-%COMP%]::before {
  transform: scale(0.95);
  opacity: 0.45;
}
.angular-mcp-container[_ngcontent-%COMP%]   .mcp-content[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: 1rem;
  width: 100%;
  box-sizing: border-box;
  animation: _ngcontent-%COMP%_rotateGradient 10s linear infinite;
  background:
    conic-gradient(
      from var(--%NS%gradient-angle) at 50% 50%,
      var(--%NS%hot-red) 0%,
      var(--%NS%vivid-pink) 20%,
      var(--%NS%electric-violet) 40%,
      transparent 50%,
      transparent 85%,
      var(--%NS%hot-red) 100%);
}
.angular-mcp-container[_ngcontent-%COMP%]   .mcp-content[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--%NS%card-background);
  border-radius: 1rem;
}
.angular-mcp-container[_ngcontent-%COMP%]   .mcp-label[_ngcontent-%COMP%] {
  color: var(--%NS%primary-contrast);
  margin-right: 1rem;
  white-space: nowrap;
  font-size: 0.9rem;
  z-index: 1;
}
.angular-mcp-container[_ngcontent-%COMP%]   .mcp-pills[_ngcontent-%COMP%] {
  font-size: 0.7rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  overflow: hidden;
  max-height: 2rem;
  z-index: 1;
}
.angular-mcp-container[_ngcontent-%COMP%]   .mcp-pill[_ngcontent-%COMP%] {
  background-color: var(--%NS%septenary-contrast);
  color: var(--%NS%vivid-pink);
  font-family: monospace;
  padding: 0.5rem;
  border-radius: 8px;
}
/*# sourceMappingURL=home.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(Home, () => [
    /* @ts-ignore */
    import("./chunk-IL6IYSQB.js").then((m) => m.SignalsDemo),
    /* @ts-ignore */
    import("./chunk-TWQIJKET.js").then((m) => m.ControlFlowExample),
    /* @ts-ignore */
    import("./chunk-UAPSYQXJ.js").then((m) => m.DeferrableViewsExample),
    /* @ts-ignore */
    import("./chunk-BJZ4SLM6.js").then((m) => m.HydrationExample)
  ], (SignalsDemo, ControlFlowExample, DeferrableViewsExample, HydrationExample) => {
    setClassMetadata(Home, [{
      type: Component,
      args: [{ selector: "adev-home", imports: [
        RouterLink,
        TextField,
        TabList,
        Tab,
        Tabs,
        TabPanel,
        TabContent,
        IconComponent,
        A11yModule,
        SignalsDemo,
        ControlFlowExample,
        DeferrableViewsExample,
        HydrationExample
      ], template: `<main class="adev-home" #home>
  <section class="logo-section">
    <div class="pattern"></div>
    <div class="content">
      <div class="adev-banner-container">
        <a href="events/v22" class="adev-banner" target="_blank">
          <h1 tabindex="-1">Angular v22 \u6765\u4E86\uFF01</h1>
          <p class="adev-banner-cta">\u26A1 \u63A2\u7D22\u65B0\u7279\u6027</p>
        </a>

        <div class="search-field">
          <docs-text-field placeholder="\u641C\u7D22" (click)="openSearch()" />
        </div>
      </div>

      @if (!uwu()) {
        <div class="title">
          <h2>\u751F\u4EA7\u529B<br />\u517C\u987E\u53EF\u6269\u5C55\u6027</h2>
          <h3>\u7528\u4E8E\u81EA\u4FE1\u5730\u6784\u5EFA\u53EF\u6269\u5C55 Web \u5E94\u7528\u7684\u6846\u67B6</h3>
        </div>
      } @else {
        <!-- UwU logo -->
        <div class="uwu">
          <img src="assets/images/uwu.png" alt="Angular \u5FBD\u6807" />
        </div>
      }

      <div class="learn-angular">
        <a href="#learn-more" class="adev-cta">
          <button class="docs-primary-btn" [attr.text]="'Get Started'" aria-label="\u5F00\u59CB\u4F7F\u7528">\u5F00\u59CB\u4F7F\u7528</button>
        </a>
        <div class="adev-arrow"></div>
      </div>
    </div>
  </section>

  <section class="features-section" #featuresSection>
    <h2 id="features">\u771F\u6B63\u80FD\u6EE1\u8DB3\u9700\u6C42<br />\u5E2E\u52A9\u4F60\u89E3\u51B3\u95EE\u9898\u7684\u7279\u6027</h2>

    <div ngTabs class="material-tabs">
      <div ngTabList selectionMode="follow" [(selectedTab)]="selectedFeatureTab">
        <div class="tab-background"></div>
        <div ngTab [value]="FEATURE_TAB.signals">\u4FE1\u53F7</div>
        <div ngTab [value]="FEATURE_TAB.controlFlow">\u63A7\u5236\u6D41</div>
        <div ngTab [value]="FEATURE_TAB.deferrableViews">\u53EF\u5EF6\u8FDF\u89C6\u56FE</div>
        <div ngTab [value]="FEATURE_TAB.hydration">\u6C34\u5408</div>
      </div>

      <div class="sliding-window">
        <div ngTabPanel [preserveContent]="true" [value]="FEATURE_TAB.signals">
          @defer (on idle) {
            <ng-template ngTabContent>
              <adev-signals-demo />
            </ng-template>
          }
        </div>

        <div ngTabPanel [preserveContent]="true" [value]="FEATURE_TAB.controlFlow">
          @defer (on idle) {
            <ng-template ngTabContent>
              <adev-control-flow-example />
            </ng-template>
          }
        </div>

        <div ngTabPanel [preserveContent]="true" [value]="FEATURE_TAB.deferrableViews">
          @defer (on idle) {
            <ng-template ngTabContent>
              <adev-defer-example />
            </ng-template>
          }
        </div>

        <div ngTabPanel [preserveContent]="true" [value]="FEATURE_TAB.hydration">
          @defer (on idle) {
            <ng-template ngTabContent>
              <adev-hydration-example />
            </ng-template>
          }
        </div>
      </div>
    </div>
  </section>

  <section class="selling-points">
    <h2>\u8BA9\u4F60\u80FD\u591F\u6784\u5EFA<br />\u66F4\u667A\u80FD\u3001\u66F4\u5FEB\u901F\u7684</h2>
    <div class="cards">
      <a class="card" routerLink="/ai/develop-with-ai">
        <div class="icon-wrapper">
          <docs-icon>auto_awesome</docs-icon>
        </div>
        <div class="card-content">
          <h3>
            <strong>AI \u4E3A\u5148</strong>\u901A\u8FC7 AI \u52A9\u529B\u5F00\u53D1\u7684\u8D44\u6E90\u548C\u96C6\u6210</h3>
        </div>
      </a>

      <a class="card" routerLink="/essentials">
        <div class="icon-wrapper">
          <docs-icon>grid_view</docs-icon>
        </div>
        <div class="card-content">
          <h3>
            <strong>\u65E2\u6709\u4E3B\u5F20\u53C8\u7075\u6D3B\uFF0C</strong>\u5F97\u76CA\u4E8E Angular \u7EC4\u4EF6\u548C\u4F9D\u8D56\u6CE8\u5165\uFF0C\u65E2\u6709\u7EC4\u7EC7\u53C8\u6A21\u5757\u5316</h3>
        </div>
      </a>

      <a class="card" routerLink="/essentials/signals">
        <div class="icon-wrapper">
          <docs-icon>sensors</docs-icon>
        </div>
        <div class="card-content">
          <h3>
            <strong>\u54CD\u5E94\u5F0F</strong>\u57FA\u4E8E Angular \u4FE1\u53F7\u5B9E\u73B0\u7EC6\u7C92\u5EA6\u54CD\u5E94\u5F0F\u7684\u5FEB\u901F\u72B6\u6001\u66F4\u65B0</h3>
        </div>
      </a>

      <a class="card" routerLink="/overview">
        <div class="icon-wrapper">
          <docs-icon>layers</docs-icon>
        </div>
        <div class="card-content">
          <h3>
            <strong>\u529F\u80FD\u9F50\u5168</strong>\u901A\u8FC7 Angular \u7684\u7B2C\u4E00\u65B9\u6A21\u5757\uFF08\u8868\u5355\u3001\u8DEF\u7531\u7B49\uFF09\u8BA9\u4E00\u5207\u534F\u540C\u5DE5\u4F5C\u7684\u5E73\u53F0</h3>
        </div>
      </a>
    </div>
  </section>

  <section class="performance-section" id="performance">
    <div class="wrapper">
      <div class="pattern"></div>
      <div class="content">
        <h2>\u5728\u6027\u80FD\u81F3\u5173\u91CD\u8981\u7684\u5730\u65B9</h2>
        <h3>\u6DF1\u53D7\u6570\u767E\u4E07\u5F00\u53D1\u8005\u4FE1\u8D56\uFF0C\u7528\u4E8E\u6784\u5EFA\u968F\u56E2\u961F\u89C4\u6A21\u6269\u5C55\u7684\u5FEB\u901F\u3001\u53EF\u9760\u5E94\u7528</h3>
        <button
          class="docs-primary-btn"
          [attr.text]="'Get started'"
          routerLink="/guide/performance"
        >
          <!-- TODO: LINK -->\u5F00\u59CB\u4F7F\u7528</button>
      </div>
    </div>
  </section>

  <section class="explore-section" id="learn-more">
    <div class="title">
      <h2>\u60F3\u4E86\u89E3\u66F4\u591A\u5173\u4E8E Angular \u7684\u4FE1\u606F\uFF1F</h2>
      <div class="pattern"></div>
    </div>

    <div class="cards-grid">
      <!-- Card 1: Tutorials -->
      <a routerLink="/tutorials/learn-angular" class="explore-card">
        <div class="card-content">
          <p>
            <span class="emphasis">\u521D\u6B21\u63A5\u89E6 Angular\uFF1F</span>
            \u8BD5\u8BD5\u6211\u4EEC\u5B8C\u5168\u5728\u6D4F\u89C8\u5668\u4E2D\u8FD0\u884C\u7684\u6559\u7A0B\u8BFE\u7A0B\uFF0C\u8BA9\u4F60\u4EB2\u8EAB\u4F53\u9A8C Angular\u3002
          </p>
          <span class="fake-button">\u5F00\u59CB\u7F16\u7801<docs-icon>arrow_forward</docs-icon></span>
          <div class="editor-background"></div>
        </div>
      </a>

      <!-- Card 2: AI -->
      <a routerLink="/ai" class="explore-card">
        <div class="card-content">
          <p>
            <span class="emphasis">\u4F60\u662F LLM \u8FD8\u662F\u5BF9 Angular \u4E2D\u7684 AI \u597D\u5947\uFF1F</span>\u524D\u5F80\u6211\u4EEC\u7684 AI \u90E8\u5206\uFF0C\u67E5\u627E\u63D0\u793A\u3001\u7B56\u7565\u3001\u6700\u4F73\u5B9E\u8DF5\u3001\u793A\u4F8B\u7B49\u3002</p>
          <span class="fake-button">Angular + AI<docs-icon>arrow_forward</docs-icon></span>
          <div class="angular-mcp-container">
            <div class="mcp-content">
              <div class="mcp-label">Angular MCP</div>
              <div class="mcp-pills">
                <span class="mcp-pill">get_best_practices</span>
                <span class="mcp-pill">ai_tutor</span>
                <span class="mcp-pill">find_examples</span>
              </div>
            </div>
          </div>
        </div>
      </a>

      <!-- Card 3: Overview -->
      <a routerLink="/overview" class="explore-card">
        <div class="card-content">
          <p>
            <span class="emphasis">\u4E3A\u4EC0\u4E48\u9009\u62E9 Angular\uFF1F</span>\u4E86\u89E3 Angular\u3001\u5B83\u7684\u4F18\u52BF\u4EE5\u53CA\u662F\u5426\u9002\u5408\u4F60\u3002</p>
          <div class="logo-background"></div>
        </div>
      </a>

      <!-- Card 4: Essentials -->
      <a routerLink="/essentials" class="explore-card">
        <div class="card-content">
          <p>
            <span class="emphasis">\u66F4\u559C\u6B22\u9605\u8BFB\uFF1F</span>
            \u6211\u4EEC\u7684\u57FA\u7840\u6307\u5357\u65E8\u5728\u5E2E\u52A9\u4F60\u5728\u4E00\u676F\u5496\u5561\uFF08\u6216\u8336\uFF09\u7684\u65F6\u95F4\u5185\u7406\u89E3 Angular \u57FA\u7840\u3002
          </p>
          <span class="fake-button">Angular \u6982\u5FF5<docs-icon>arrow_forward</docs-icon></span>
        </div>
      </a>
    </div>
  </section>

  <section class="learn-more-bottom-section" id="bottom">
    <div class="pattern"></div>
    <div class="content">
      <h2>\u60F3\u4E86\u89E3\u66F4\u591A\u5173\u4E8E Angular \u7684\u4FE1\u606F\uFF1F</h2>
      <button
        class="docs-primary-btn"
        [attr.text]="'Learn more'"
        aria-label="\u4E86\u89E3\u66F4\u591A"
        routerLink="/overview"
      >\u4E86\u89E3\u66F4\u591A</button>
    </div>
  </section>
</main>
`, styles: [`/* src/app/features/home/home.component.scss */
:host {
  width: 100%;
  position: relative;
  display: block;
  --card-background: var(--page-background);
  --pattern-url: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><defs><pattern id='p' patternUnits='userSpaceOnUse' width='72' height='72'><g transform='translate(36 36) rotate(-60)'><line x1='-10' y1='0' x2='10' y2='0' stroke='white' stroke-width='3' stroke-linecap='round'/></g></pattern></defs><rect width='100%' height='100%' fill='url(%23p)'/></svg>");
}
.adev-banner-container {
  margin-top: 3rem;
  padding: 0 3rem;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  top: var(--layout-padding);
  left: calc(var(--layout-padding) + var(--primary-nav-width));
  z-index: 1;
}
@media (max-width: 900px) {
  .adev-banner-container {
    justify-content: center;
    margin-top: 4rem;
  }
}
@media (max-width: 700px) {
  .adev-banner-container {
    margin-top: 1rem;
  }
}
.adev-banner {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 1px solid var(--senary-contrast);
  background: var(--page-background);
  border-radius: 0.25rem;
  padding: 10px;
  max-width: 100%;
  width: fit-content;
  box-sizing: border-box;
}
.adev-banner h1,
.adev-banner p {
  display: inline;
  font-size: 0.875rem;
  margin: 0;
  background-image: var(--red-to-pink-to-purple-horizontal-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  width: fit-content;
  box-shadow: none;
  position: relative;
}
.adev-banner h1.adev-banner-cta,
.adev-banner p.adev-banner-cta {
  color: var(--tertiary-contrast);
}
.adev-banner h1.adev-banner-cta::after,
.adev-banner p.adev-banner-cta::after {
  content: "";
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 1px;
  bottom: -2px;
  left: 0;
  background: var(--red-to-pink-to-purple-horizontal-gradient);
  transform-origin: bottom right;
  transition: transform 0.3s ease;
}
.adev-banner:hover .adev-banner-cta::after {
  transform: scaleX(1);
  transform-origin: bottom left;
}
@media (min-width: 901px) {
  section {
    padding-left: 7rem;
  }
}
section {
  text-align: center;
}
section h2 {
  padding: 0 1rem;
  font-size: clamp(1rem, 9vw, 38pt);
}
#features {
  margin: 0;
  padding: 2.5rem 1rem;
}
@property --gradient-angle { syntax: "<angle>"; initial-value: 90deg; inherits: false; }
@keyframes rotateGradient {
  from {
    --gradient-angle: 0deg;
  }
  to {
    --gradient-angle: 360deg;
  }
}
@property --pulse-inner { syntax: "<percentage>"; initial-value: 20%; inherits: false; }
@property --pulse-outer { syntax: "<percentage>"; initial-value: 75%; inherits: false; }
@keyframes pulse {
  0% {
    --pulse-inner: 30%;
    --pulse-outer: 75%;
  }
  50% {
    --pulse-inner: 30%;
    --pulse-outer: 60%;
  }
  100% {
    --pulse-inner: 30%;
    --pulse-outer: 75%;
  }
}
.logo-section {
  position: relative;
  display: flex;
  flex-direction: column;
  height: min(700px, 100vh);
}
@media (max-width: 775px) {
  .logo-section {
    height: min(700px, 100vh - 60px);
  }
}
.logo-section .pattern {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--pattern-url);
  mask-image: var(--pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  width: calc(100% - 7rem);
}
@media (max-width: 900px) {
  .logo-section .pattern {
    width: 100%;
  }
}
.logo-section .pattern {
  animation: rotateGradient 10s linear infinite;
  background:
    conic-gradient(
      from 122deg at 50% 50%,
      transparent 17%,
      #f627e3 25%,
      #6911d2 32%,
      transparent 38%,
      transparent 61%,
      #6911d2 71%,
      #f627e3 81%,
      transparent 91%);
}
.logo-section .pattern:after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      transparent,
      var(--page-background));
  bottom: 0;
  height: 50px;
  top: auto;
}
.logo-section .search-field {
  display: flex;
}
@media (max-width: 900px) {
  .logo-section .search-field {
    display: none;
  }
}
.logo-section .content {
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.logo-section .content h2 {
  font-size: clamp(3rem, 6vw, 5rem);
  margin-bottom: 0;
}
.logo-section .content h3 {
  font-size: clamp(0.5rem, 4vw, 1rem);
  color: var(--quaternary-contrast);
}
@media (max-width: 900px) {
  .logo-section {
    margin-top: 4rem;
  }
}
.logo-section button {
  margin-bottom: 5rem;
}
@media (max-width: 775px) {
  .logo-section button {
    font-size: 1rem;
  }
}
@media (max-width: 700px) {
  .logo-section button {
    font-size: 0.8rem;
  }
}
.logo-section .svg {
  fill-rule: evenodd;
  clip-rule: evenodd;
  stroke-linejoin: round;
  stroke-miterlimit: 2;
  color: var(--primary-contrast);
  max-width: 680px;
}
.logo-section h2 {
  margin-top: 0;
  font-size: 1.2rem;
}
@media (max-width: 775px) {
  .logo-section h2 {
    font-size: 1rem;
  }
}
.logo-section .uwu img {
  width: 50vw;
}
.features-section [ngTabs] {
  overflow: hidden;
  width: 100%;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
}
.features-section [ngTabList] {
  padding: 4px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  list-style: none;
  position: relative;
  background: var(--card-background);
  border: 1px solid var(--quinary-contrast);
  border-radius: 0.5rem;
  width: fit-content;
  margin: 0 auto 2rem;
}
@media (max-width: 700px) {
  .features-section [ngTabList] {
    width: auto;
    margin: 0 0.5rem 1rem;
  }
}
.features-section [ngTabList] .tab-background {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / 4);
  background-color: var(--septenary-contrast);
  border-radius: 0.5rem;
  transition: transform 0.2s ease-in-out;
}
.features-section [ngTabList]:has(> :nth-child(2)[aria-selected=true]) .tab-background {
  transform: translateX(0%);
}
.features-section [ngTabList]:has(> :nth-child(3)[aria-selected=true]) .tab-background {
  transform: translateX(100%);
}
.features-section [ngTabList]:has(> :nth-child(4)[aria-selected=true]) .tab-background {
  transform: translateX(200%);
}
.features-section [ngTabList]:has(> :nth-child(5)[aria-selected=true]) .tab-background {
  transform: translateX(300%);
}
.features-section [ngTab] {
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;
  padding: 0.5rem;
  cursor: pointer;
  color: var(--tertiary-contrast);
  font-size: 14px;
  border-radius: 0.5rem;
  transition: all 0.2s ease-in-out;
  position: relative;
  z-index: 1;
}
.features-section [ngTab]:hover {
  color: var(--primary-contrast);
}
.features-section [ngTab][aria-selected=true] {
  color: var(--electric-violet);
}
.features-section .sliding-window {
  width: 400%;
  display: flex;
  transition: all 0.2s ease-in-out;
}
.features-section [ngTabList]:has(> :nth-child(2)[aria-selected=true]) ~ .sliding-window {
  transform: translateX(0%);
}
.features-section [ngTabList]:has(> :nth-child(3)[aria-selected=true]) ~ .sliding-window {
  transform: translateX(-25%);
}
.features-section [ngTabList]:has(> :nth-child(4)[aria-selected=true]) ~ .sliding-window {
  transform: translateX(-50%);
}
.features-section [ngTabList]:has(> :nth-child(5)[aria-selected=true]) ~ .sliding-window {
  transform: translateX(-75%);
}
.features-section [ngTabPanel] {
  display: grid;
  place-items: start center;
  padding: 1rem 3rem;
  min-height: 100px;
  width: 25%;
  box-sizing: border-box;
}
@media (max-width: 700px) {
  .features-section [ngTabPanel] {
    padding: 0.5rem;
  }
}
.two-column-step {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  text-align: left;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;
  background-color: var(--card-background);
  border: 1px solid var(--senary-contrast);
  border-radius: 0.5rem;
  padding: 2rem;
}
@media (max-width: 775px) {
  .two-column-step {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
  }
}
.step-description {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.step-description .header {
  font-size: 1.75rem;
}
.step-description .description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--secondary-contrast);
}
.step-description .description .code {
  font-family: monospace;
  background: rgba(128, 128, 128, 0.2);
  padding: 0.1rem 0.3rem;
  border-radius: 0.5rem;
  margin: 0 0.1rem;
}
.step-code {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.selling-points {
  max-width: 1440px;
  margin: 0 auto 6rem;
  box-sizing: border-box;
}
.selling-points .cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  text-align: left;
  overflow-x: auto;
  margin: 0 1rem;
}
@media (max-width: 900px) {
  .selling-points .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 700px) {
  .selling-points .cards {
    grid-template-columns: 1fr;
  }
}
.selling-points .card {
  background-color: var(--card-background);
  border: 1px solid var(--senary-contrast);
  border-radius: 0.5rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}
.selling-points .card:hover {
  border-color: var(--quinary-contrast);
  background: var(--octonary-contrast);
  cursor: pointer;
}
.selling-points .icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-contrast);
  position: relative;
  background:
    linear-gradient(
      90deg,
      var(--orange-red) 0%,
      var(--vivid-pink) 50%,
      var(--electric-violet) 100%);
}
.selling-points .icon-wrapper::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--card-background);
  border-radius: calc(0.5rem - 1px);
}
.selling-points .icon-wrapper docs-icon {
  font-size: 24px;
  position: relative;
  z-index: 1;
}
.selling-points .card-content h3 {
  font-size: 1rem;
  line-height: 1.5;
  color: var(--secondary-contrast);
  margin: 0;
}
.selling-points .card-content h3 strong {
  color: var(--primary-contrast);
  font-weight: 600;
}
.performance-section {
  display: flex;
  justify-content: center;
  align-items: center;
}
.performance-section .wrapper {
  width: 800px;
  height: 800px;
  position: relative;
  display: flex;
  justify-content: center;
}
@media (max-width: 700px) {
  .performance-section .wrapper {
    width: 400px;
    height: 400px;
  }
}
.performance-section .pattern {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--pattern-url);
  mask-image: var(--pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  z-index: -1;
  width: 100%;
  background:
    radial-gradient(
      transparent 28%,
      #f627e3 45%,
      #6911d2 55%,
      transparent 69%);
}
@media (max-width: 700px) {
  .performance-section .pattern {
    opacity: 0.7;
  }
}
.performance-section .content {
  height: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.performance-section .content h2 {
  margin-bottom: 0;
}
.performance-section .content h3 {
  font-size: 12pt;
  color: var(--quaternary-contrast);
  max-width: 400px;
  margin: 0 1rem;
}
.performance-section .content button {
  margin-top: 2rem;
}
.learn-more-bottom-section {
  position: relative;
  display: flex;
  height: min(500px, 100vh);
}
.learn-more-bottom-section .pattern {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--pattern-url);
  mask-image: var(--pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  width: calc(100% - 7rem);
  animation: pulse 4s ease-in-out infinite;
  background:
    radial-gradient(
      circle at 50% 125%,
      transparent 20%,
      #f627e3 35%,
      #6911d2 55%,
      transparent var(--pulse-outer));
}
@media (max-width: 900px) {
  .learn-more-bottom-section .pattern {
    width: 100%;
  }
}
.learn-more-bottom-section .content {
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: auto;
  max-width: 600px;
}
.learn-more-bottom-section .content h2 {
  margin-bottom: 0rem;
}
.learn-more-bottom-section .content h3 {
  font-size: 12pt;
  margin-bottom: 3rem;
}
.learn-more-bottom-section .content button {
  position: absolute;
  bottom: 3rem;
}
.explore-section {
  max-width: 1440px;
  margin: 0 auto;
  box-sizing: border-box;
}
.explore-section .title {
  position: relative;
  height: clamp(150px, 40vw, 400px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.explore-section .title h2 {
  max-width: 512px;
  z-index: 1;
  position: relative;
}
.explore-section .title .pattern {
  pointer-events: none;
  position: absolute;
  height: 100%;
  -webkit-mask-image: var(--pattern-url);
  mask-image: var(--pattern-url);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: repeat;
  mask-repeat: repeat;
  height: 120%;
  width: 100%;
  animation: rotateGradient 10s linear infinite;
  background:
    radial-gradient(
      circle at 50% 150%,
      #f627e3 50%,
      #6911d2 66%,
      transparent 75%);
}
.explore-section .cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 2rem;
  margin: 0 1rem;
}
@media (max-width: 700px) {
  .explore-section .cards-grid {
    grid-template-columns: 1fr;
  }
}
.explore-section .explore-card {
  display: flex;
  flex-direction: column;
  background: var(--card-background);
  border: 1px solid var(--senary-contrast);
  border-radius: 1rem;
  overflow: hidden;
  text-decoration: none;
  transition: border-color 0.3s ease;
  height: 100%;
  min-height: 500px;
  position: relative;
  cursor: pointer;
  animation: rotateGradient 6s linear infinite;
}
.explore-section .explore-card::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--card-background);
  border-radius: calc(1rem - 1px);
}
.explore-section .explore-card:hover .fake-button {
  background-position: 100% 0%;
}
.explore-section .explore-card:hover .fake-button docs-icon {
  transform: translateX(4px);
  color: var(--electric-violet);
}
.explore-section .explore-card:hover {
  background:
    linear-gradient(
      var(--gradient-angle),
      var(--orange-red) 0%,
      var(--electric-violet) 39%,
      transparent 81%);
}
.explore-section .explore-card .card-content {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 2.5rem;
  z-index: 2;
  flex: 1;
}
.explore-section .explore-card .card-content p {
  color: var(--quaternary-contrast);
  line-height: 1.5;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}
.explore-section .explore-card .card-content p .emphasis {
  color: var(--secondary-contrast);
}
.explore-section .explore-card .fake-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--tertiary-contrast);
  transition: color 0.3s ease;
  background:
    linear-gradient(
      90deg,
      var(--tertiary-contrast) 0%,
      var(--tertiary-contrast) 47%,
      var(--orange-red) 51%,
      var(--electric-violet) 100%);
  background-size: 200% 100%;
  background-position: 0% 0%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  transition: background-position 0.5s ease;
}
.explore-section .explore-card .fake-button docs-icon {
  font-size: 1.2rem;
  color: var(--tertiary-contrast);
  transition: transform 0.3s ease, color 0.3s ease;
}
.explore-section .explore-card .editor-background {
  --img: url("./media/editor-light.png");
  background-image:
    linear-gradient(
      135deg,
      transparent,
      var(--card-background)),
    var(--img);
  position: absolute;
  bottom: 1px;
  right: 1px;
  width: 50%;
  height: clamp(100px, 25vw, 300px);
  background-size: cover;
  border-bottom-right-radius: 1rem;
}
@media (max-width: 700px) {
  .explore-section .explore-card .editor-background {
    height: 50vw;
  }
}
::ng-deep .docs-dark-mode .explore-section .explore-card .editor-background {
  --img: url("./media/editor-dark.png") !important;
}
.explore-section .explore-card .logo-background {
  --logo-svg: url("./media/angular-logo-light.svg");
  background-image: var(--logo-svg);
  position: absolute;
  bottom: -100px;
  right: -100px;
  width: 490px;
  height: 453px;
}
::ng-deep .docs-dark-mode .explore-section .explore-card .logo-background {
  --logo-svg: url("./media/angular-logo-dark.svg") !important;
}
.angular-mcp-container {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: auto;
  border-radius: 1rem;
}
.angular-mcp-container::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    linear-gradient(
      90deg,
      #a800d6 0%,
      #ff266f 50%,
      #ff5c39 100%);
  filter: blur(40px);
  opacity: 0.25;
  transform: scale(0.7);
  transition: all 0.5s ease;
}
.explore-card:hover .angular-mcp-container::before {
  transform: scale(0.95);
  opacity: 0.45;
}
.angular-mcp-container .mcp-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: 1rem;
  width: 100%;
  box-sizing: border-box;
  animation: rotateGradient 10s linear infinite;
  background:
    conic-gradient(
      from var(--gradient-angle) at 50% 50%,
      var(--hot-red) 0%,
      var(--vivid-pink) 20%,
      var(--electric-violet) 40%,
      transparent 50%,
      transparent 85%,
      var(--hot-red) 100%);
}
.angular-mcp-container .mcp-content::after {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--card-background);
  border-radius: 1rem;
}
.angular-mcp-container .mcp-label {
  color: var(--primary-contrast);
  margin-right: 1rem;
  white-space: nowrap;
  font-size: 0.9rem;
  z-index: 1;
}
.angular-mcp-container .mcp-pills {
  font-size: 0.7rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  overflow: hidden;
  max-height: 2rem;
  z-index: 1;
}
.angular-mcp-container .mcp-pill {
  background-color: var(--septenary-contrast);
  color: var(--vivid-pink);
  font-family: monospace;
  padding: 0.5rem;
  border-radius: 8px;
}
/*# sourceMappingURL=home.component.css.map */
`] }]
    }], () => [], { uwu: [{ type: Input, args: [{ isSignal: true, alias: "uwu", required: false }] }], featuresSection: [{ type: ViewChild, args: ["featuresSection", { isSignal: true }] }] });
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/app/features/home/home.component.ts", lineNumber: 55 });
})();
export {
  Home as default
};
//# debugId=97b072f7-acf4-5a2e-8b88-b6425d762d98
//# sourceMappingURL=chunk-HTBBNUL5.js.map
