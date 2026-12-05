import {
  ListExpansion
} from "./chunk-5ZEHKLTV.js";
import {
  ListFocus,
  ListNavigation
} from "./chunk-ONY34JCD.js";
import {
  DeferredContent,
  DeferredContentAware
} from "./chunk-XEPVT4S5.js";
import {
  ClickEventManager
} from "./chunk-BGW5QBMJ.js";
import {
  KeyboardEventManager,
  SortedCollection,
  computed as computed2,
  linkedSignal as linkedSignal2,
  reportViolations,
  signal as signal2
} from "./chunk-VPCJHXHL.js";
import {
  Directionality,
  _IdGenerator,
  _getEventTarget
} from "./chunk-OQQAJVND.js";
import {
  ContentChild,
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  Output,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  forwardRef,
  init_core,
  inject,
  input,
  linkedSignal,
  model,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  ɵɵHostDirectivesFeature,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵcontentQuerySignal,
  ɵɵdefineDirective,
  ɵɵlistener,
  ɵɵqueryAdvance
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/tabs.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_tabs-chunk.mjs
var TabPattern = class {
  inputs;
  id;
  disabled;
  element = () => this.inputs.element();
  expandable = () => true;
  expanded = linkedSignal2(() => this.inputs.tabList().selectedTab() === this);
  active = computed2(() => this.inputs.tabList().inputs.activeItem() === this);
  selected = computed2(() => this.inputs.tabList().selectedTab() === this);
  tabIndex = computed2(() => this.inputs.tabList().focusBehavior.getItemTabIndex(this));
  controls = computed2(() => this.inputs.tabPanel()?.id());
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
    this.disabled = inputs.disabled;
  }
  open() {
    return this.inputs.tabList().open(this);
  }
};
var TabPanelPattern = class {
  inputs;
  id;
  hidden = computed2(() => this.inputs.tab()?.expanded() === false);
  tabIndex = computed2(() => this.hidden() ? -1 : 0);
  labelledBy = computed2(() => this.inputs.tab()?.id());
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
  }
};
var TabListPattern = class {
  inputs;
  focusBehavior;
  navigationBehavior;
  expansionBehavior;
  hasBeenInteracted = signal2(false);
  isFocused = signal2(false);
  activeTab;
  selectedTab;
  orientation;
  disabled;
  tabIndex = computed2(() => this.focusBehavior.getListTabIndex());
  activeDescendant = computed2(() => this.focusBehavior.getActiveDescendant());
  followFocus = computed2(() => this.inputs.selectionMode() === "follow");
  prevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  nextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  keydown = computed2(() => {
    return new KeyboardEventManager().on(this.prevKey, () => this._navigate(() => this.navigationBehavior.prev(), this.followFocus()), {
      ignoreRepeat: false
    }).on(this.nextKey, () => this._navigate(() => this.navigationBehavior.next(), this.followFocus()), {
      ignoreRepeat: false
    }).on("Home", () => this._navigate(() => this.navigationBehavior.first(), this.followFocus())).on("End", () => this._navigate(() => this.navigationBehavior.last(), this.followFocus())).on(" ", () => this.open()).on("Enter", () => this.open());
  });
  clickManager = computed2(() => {
    return new ClickEventManager().on((e) => this._navigate(() => this.navigationBehavior.goto(this._getItem(e)), true));
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.selectedTab = inputs.selectedTab;
    this.activeTab = inputs.activeItem;
    this.orientation = inputs.orientation;
    this.disabled = inputs.disabled;
    this.focusBehavior = new ListFocus(inputs);
    this.navigationBehavior = new ListNavigation(__spreadProps(__spreadValues({}, inputs), {
      focusManager: this.focusBehavior
    }));
    this.expansionBehavior = new ListExpansion(__spreadProps(__spreadValues({}, inputs), {
      multiExpandable: () => false
    }));
  }
  setDefaultState() {
    let firstItem;
    for (const item of this.inputs.items()) {
      if (!this.focusBehavior.isFocusable(item)) continue;
      if (firstItem === void 0) {
        firstItem = item;
      }
      if (item.selected()) {
        this.inputs.activeItem.set(item);
        return;
      }
    }
    if (firstItem !== void 0) {
      this.inputs.activeItem.set(firstItem);
    }
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted()) return;
    this.setDefaultState();
  }
  onKeydown(event) {
    if (!this.disabled()) {
      this.hasBeenInteracted.set(true);
      this.keydown().handle(event);
    }
  }
  onClick(event) {
    if (!this.disabled()) {
      this.hasBeenInteracted.set(true);
      this.clickManager().handle(event);
    }
  }
  onFocusIn(event) {
    this.hasBeenInteracted.set(true);
    this.isFocused.set(true);
    if (event) {
      this.focusBehavior.sync(this._getItem(event));
    }
  }
  onFocusOut(event) {
    const relatedTarget = event.relatedTarget;
    if (!this.inputs.element()?.contains(relatedTarget)) {
      this.isFocused.set(false);
    }
  }
  open(tab) {
    tab ??= this.activeTab();
    if (tab === void 0) return false;
    const success = this.expansionBehavior.open(tab);
    if (success) {
      this.selectedTab.set(tab);
    }
    return success;
  }
  _navigate(op, shouldExpand = false) {
    const success = op();
    if (success && shouldExpand) {
      this.open();
    }
  }
  _getItem(e) {
    const target = _getEventTarget(e);
    if (!(target instanceof Element)) {
      return;
    }
    const element = target.closest('[role="tab"]');
    return element ? this.inputs.items().find((i) => i.element() === element) : void 0;
  }
};

// node_modules/@angular/aria/fesm2022/tabs.mjs
var TABS = new InjectionToken("TABS");
var TAB_LIST = new InjectionToken("TAB_LIST");
var Tabs = class _Tabs {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _tabList = signal(void 0, ...ngDevMode ? [{
    debugName: "_tabList"
  }] : []);
  _collection = new SortedCollection();
  _tabPatterns = computed(() => this._tabList()?._tabPatterns(), ...ngDevMode ? [{
    debugName: "_tabPatterns"
  }] : []);
  _tabPanelPatterns = computed(() => this._collection.orderedItems().map((tabpanel) => tabpanel._pattern), ...ngDevMode ? [{
    debugName: "_tabPanelPatterns"
  }] : []);
  _panelMap = computed(() => {
    const map = /* @__PURE__ */ new Map();
    for (const panel of this._collection.orderedItems()) {
      map.set(panel.value(), panel._pattern);
    }
    return map;
  }, ...ngDevMode ? [{
    debugName: "_panelMap"
  }] : []);
  _tabMap = computed(() => {
    const map = /* @__PURE__ */ new Map();
    const tabList = this._tabList();
    if (tabList) {
      for (const tab of tabList._collection.orderedItems()) {
        map.set(tab.value(), tab._pattern);
      }
    }
    return map;
  }, ...ngDevMode ? [{
    debugName: "_tabMap"
  }] : []);
  constructor() {
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  _register(child) {
    this._tabList.set(child);
  }
  _unregister() {
    this._tabList.set(void 0);
  }
  static \u0275fac = function Tabs_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Tabs)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Tabs,
    selectors: [["", "ngTabs", ""]],
    exportAs: ["ngTabs"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: TABS,
      useExisting: _Tabs
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Tabs, [{
    type: Directive,
    args: [{
      selector: "[ngTabs]",
      exportAs: "ngTabs",
      providers: [{
        provide: TABS,
        useExisting: Tabs
      }]
    }]
  }], () => [], null);
})();
var TabList = class _TabList {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _tabsParent = inject(TABS);
  _collection = new SortedCollection();
  _tabPatterns = computed(() => this._collection.orderedItems().map((tab) => tab._pattern), ...ngDevMode ? [{
    debugName: "_tabPatterns"
  }] : []);
  orientation = input("horizontal", ...ngDevMode ? [{
    debugName: "orientation"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  wrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  focusMode = input("roving", ...ngDevMode ? [{
    debugName: "focusMode"
  }] : []);
  selectionMode = input("follow", ...ngDevMode ? [{
    debugName: "selectionMode"
  }] : []);
  selectedTab = model(...ngDevMode ? [void 0, {
    debugName: "selectedTab"
  }] : []);
  _selectedTabPattern = linkedSignal(() => {
    const tab = this.findTab(this.selectedTab());
    return tab?._pattern;
  }, ...ngDevMode ? [{
    debugName: "_selectedTabPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern = new TabListPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this._elementRef.nativeElement,
    activeItem: signal(void 0),
    items: this._tabPatterns,
    selectedTab: this._selectedTabPattern
  }));
  constructor() {
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
    afterRenderEffect(() => {
      this._pattern.setDefaultStateEffect();
    });
    afterRenderEffect({
      write: () => {
        const pattern = this._selectedTabPattern();
        const tab = this._collection.orderedItems().find((tab2) => tab2._pattern == pattern);
        this.selectedTab.set(tab?.value());
      }
    });
    afterRenderEffect({
      write: () => {
        const selectedTab = this._selectedTabPattern();
        const isFocused = this._pattern.isFocused();
        untracked(() => {
          if (selectedTab && !isFocused) {
            this._pattern.focusBehavior.sync(selectedTab);
          }
        });
      }
    });
    afterRenderEffect({
      write: () => {
        const items = this._tabPatterns();
        const activeItem = untracked(() => this._pattern.inputs.activeItem());
        if (activeItem && !items.includes(activeItem)) {
          this._pattern.isFocused.set(false);
          this._pattern.setDefaultState();
        }
      }
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          const values = this._collection.orderedItems().map((t) => t.value());
          const duplicates = values.filter((item, index) => values.indexOf(item) !== index);
          if (duplicates.length > 0) {
            violations.push(`Duplicate value '${duplicates[0]}' detected inside ngTabList.`);
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  ngOnInit() {
    this._tabsParent._register(this);
  }
  ngOnDestroy() {
    this._tabsParent._unregister();
    this._collection.stopObserving();
  }
  open(value) {
    return this._pattern.open(this.findTab(value)?._pattern);
  }
  findTab(value) {
    return value ? this._collection.orderedItems().find((tab) => tab.value() === value) : void 0;
  }
  static \u0275fac = function TabList_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TabList)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _TabList,
    selectors: [["", "ngTabList", ""]],
    hostAttrs: ["role", "tablist"],
    hostVars: 4,
    hostBindings: function TabList_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function TabList_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function TabList_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focusin", function TabList_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        })("focusout", function TabList_focusout_HostBindingHandler($event) {
          return ctx._pattern.onFocusOut($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx._pattern.tabIndex())("aria-disabled", ctx._pattern.disabled())("aria-orientation", ctx._pattern.orientation())("aria-activedescendant", ctx._pattern.activeDescendant());
      }
    },
    inputs: {
      orientation: [1, "orientation"],
      wrap: [1, "wrap"],
      softDisabled: [1, "softDisabled"],
      focusMode: [1, "focusMode"],
      selectionMode: [1, "selectionMode"],
      selectedTab: [1, "selectedTab"],
      disabled: [1, "disabled"]
    },
    outputs: {
      selectedTab: "selectedTabChange"
    },
    exportAs: ["ngTabList"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: TAB_LIST,
      useExisting: _TabList
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabList, [{
    type: Directive,
    args: [{
      selector: "[ngTabList]",
      exportAs: "ngTabList",
      host: {
        "role": "tablist",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-orientation]": "_pattern.orientation()",
        "[attr.aria-activedescendant]": "_pattern.activeDescendant()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(focusin)": "_pattern.onFocusIn($event)",
        "(focusout)": "_pattern.onFocusOut($event)"
      },
      providers: [{
        provide: TAB_LIST,
        useExisting: TabList
      }]
    }]
  }], () => [], {
    orientation: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "orientation",
        required: false
      }]
    }],
    wrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "wrap",
        required: false
      }]
    }],
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
        required: false
      }]
    }],
    focusMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusMode",
        required: false
      }]
    }],
    selectionMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionMode",
        required: false
      }]
    }],
    selectedTab: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectedTab",
        required: false
      }]
    }, {
      type: Output,
      args: ["selectedTabChange"]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }]
  });
})();
var Tab = class _Tab {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _tabList = inject(TAB_LIST);
  id = input(inject(_IdGenerator).getId("ng-tab-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _tabpanelPattern = computed(() => {
    return this._tabList._tabsParent._panelMap().get(this.value());
  }, ...ngDevMode ? [{
    debugName: "_tabpanelPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  value = input.required(...ngDevMode ? [{
    debugName: "value"
  }] : []);
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  selected = computed(() => this._pattern.selected(), ...ngDevMode ? [{
    debugName: "selected"
  }] : []);
  _pattern = new TabPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this.element,
    tabList: () => this._tabList._pattern,
    tabPanel: this._tabpanelPattern
  }));
  open() {
    this._pattern.open();
  }
  constructor() {
    if (this.element.tagName === "BUTTON" && !this.element.hasAttribute("type")) {
      this.element.setAttribute("type", "button");
    }
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          if (this._tabList && this._tabList._tabsParent) {
            if (!this._tabList._tabsParent._panelMap().has(this.value())) {
              violations.push(`ngTab with value '${this.value()}' does not have a corresponding ngTabPanel.`);
            }
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  ngOnInit() {
    this._tabList._collection.register(this);
  }
  ngOnDestroy() {
    this._tabList._collection.unregister(this);
  }
  static \u0275fac = function Tab_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Tab)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Tab,
    selectors: [["", "ngTab", ""]],
    hostAttrs: ["role", "tab"],
    hostVars: 6,
    hostBindings: function Tab_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("data-active", ctx.active())("id", ctx._pattern.id())("tabindex", ctx._pattern.tabIndex())("aria-selected", ctx.selected())("aria-disabled", ctx._pattern.disabled())("aria-controls", ctx._pattern.controls());
      }
    },
    inputs: {
      id: [1, "id"],
      disabled: [1, "disabled"],
      value: [1, "value"]
    },
    exportAs: ["ngTab"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Tab, [{
    type: Directive,
    args: [{
      selector: "[ngTab]",
      exportAs: "ngTab",
      host: {
        "role": "tab",
        "[attr.data-active]": "active()",
        "[attr.id]": "_pattern.id()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.aria-selected]": "selected()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-controls]": "_pattern.controls()"
      }
    }]
  }], () => [], {
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: true
      }]
    }]
  });
})();
var TabContent = class _TabContent {
  static \u0275fac = function TabContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TabContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _TabContent,
    selectors: [["ng-template", "ngTabContent", ""]],
    exportAs: ["ngTabContent"],
    features: [\u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngTabContent]",
      exportAs: "ngTabContent",
      hostDirectives: [DeferredContent]
    }]
  }], null, null);
})();
var TabPanel = class _TabPanel {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _deferredContentAware = inject(DeferredContentAware);
  _tabs = inject(TABS);
  id = input(inject(_IdGenerator).getId("ng-tabpanel-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _tabPattern = computed(() => {
    return this._tabs._tabMap().get(this.value());
  }, ...ngDevMode ? [{
    debugName: "_tabPattern"
  }] : []);
  value = input.required(...ngDevMode ? [{
    debugName: "value"
  }] : []);
  visible = computed(() => !this._pattern.hidden(), ...ngDevMode ? [{
    debugName: "visible"
  }] : []);
  _pattern = new TabPanelPattern(__spreadProps(__spreadValues({}, this), {
    tab: this._tabPattern
  }));
  _tabContent = contentChild(TabContent, ...ngDevMode ? [{
    debugName: "_tabContent"
  }] : []);
  constructor() {
    afterRenderEffect({
      write: () => {
        this._deferredContentAware.contentVisible.set(this.visible());
      }
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          if (!this._tabContent()) {
            violations.push("ngTabPanel must have an ngTabContent structural directive to render.");
          }
          if (!this._tabs._tabMap().has(this.value())) {
            violations.push(`ngTabPanel with value '${this.value()}' does not have a corresponding ngTab.`);
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  ngOnInit() {
    this._tabs._collection.register(this);
  }
  ngOnDestroy() {
    this._tabs._collection.unregister(this);
  }
  static \u0275fac = function TabPanel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TabPanel)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _TabPanel,
    selectors: [["", "ngTabPanel", ""]],
    contentQueries: function TabPanel_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._tabContent, TabContent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    hostAttrs: ["role", "tabpanel"],
    hostVars: 4,
    hostBindings: function TabPanel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx._pattern.id())("tabindex", ctx._pattern.tabIndex())("inert", !ctx.visible() ? true : null)("aria-labelledby", ctx._pattern.labelledBy());
      }
    },
    inputs: {
      id: [1, "id"],
      value: [1, "value"]
    },
    exportAs: ["ngTabPanel"],
    features: [\u0275\u0275HostDirectivesFeature([{
      directive: DeferredContentAware,
      inputs: ["preserveContent", "preserveContent"]
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabPanel, [{
    type: Directive,
    args: [{
      selector: "[ngTabPanel]",
      exportAs: "ngTabPanel",
      host: {
        "role": "tabpanel",
        "[attr.id]": "_pattern.id()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.inert]": "!visible() ? true : null",
        "[attr.aria-labelledby]": "_pattern.labelledBy()"
      },
      hostDirectives: [{
        directive: DeferredContentAware,
        inputs: ["preserveContent"]
      }]
    }]
  }], () => [], {
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }],
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: true
      }]
    }],
    _tabContent: [{
      type: ContentChild,
      args: [forwardRef(() => TabContent), {
        isSignal: true
      }]
    }]
  });
})();

export {
  Tabs,
  TabList,
  Tab,
  TabContent,
  TabPanel
};
//# debugId=b9b6bef5-e09a-5a40-9506-c1f3e0e734b3
//# sourceMappingURL=chunk-U2ATKCRD.js.map
