import {
  ListFocus,
  ListNavigation
} from "./chunk-ONY34JCD.js";
import {
  KeyboardEventManager,
  SortedCollection,
  computed as computed2,
  reportViolations,
  signal as signal2
} from "./chunk-VPCJHXHL.js";
import {
  Directionality,
  _IdGenerator,
  _getEventTarget
} from "./chunk-OQQAJVND.js";
import {
  ContentChildren,
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  init_core,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵcontentQuerySignal,
  ɵɵdefineDirective,
  ɵɵdomProperty,
  ɵɵlistener,
  ɵɵqueryAdvance
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/toolbar.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_toolbar-widget-group-chunk.mjs
var ToolbarPattern = class {
  inputs;
  focusManager;
  navigationBehavior;
  hasBeenInteracted = signal2(false);
  orientation;
  softDisabled;
  disabled = computed2(() => this.focusManager.isListDisabled());
  tabIndex = computed2(() => this.focusManager.getListTabIndex());
  activeDescendant = computed2(() => this.focusManager.getActiveDescendant());
  activeItem = () => this.inputs.activeItem();
  _prevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  _nextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  _altPrevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
    }
    return "ArrowUp";
  });
  _altNextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
    }
    return "ArrowDown";
  });
  _keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    const activeItem = this.inputs.activeItem();
    manager.on(this._nextKey, () => this.navigationBehavior.next(), {
      ignoreRepeat: false
    }).on(this._prevKey, () => this.navigationBehavior.prev(), {
      ignoreRepeat: false
    }).on("Home", () => this.navigationBehavior.first()).on("End", () => this.navigationBehavior.last());
    if (activeItem?.group()) {
      manager.on(this._altNextKey, () => this._groupNext(), {
        ignoreRepeat: false
      }).on(this._altPrevKey, () => this._groupPrev(), {
        ignoreRepeat: false
      });
    }
    return manager;
  });
  _groupNext() {
    const currGroup = this.inputs.activeItem()?.group();
    const nextGroup = this.navigationBehavior.peekNext()?.group();
    if (!currGroup) {
      return;
    }
    if (currGroup !== nextGroup) {
      this.navigationBehavior.goto(this.navigationBehavior.peekFirst({
        items: currGroup.inputs.items()
      }));
      return;
    }
    this.navigationBehavior.next();
  }
  _groupPrev() {
    const currGroup = this.inputs.activeItem()?.group();
    const nextGroup = this.navigationBehavior.peekPrev()?.group();
    if (!currGroup) {
      return;
    }
    if (currGroup !== nextGroup) {
      this.navigationBehavior.goto(this.navigationBehavior.peekLast({
        items: currGroup.inputs.items()
      }));
      return;
    }
    this.navigationBehavior.prev();
  }
  _goto(e) {
    const item = this.inputs.getItem(_getEventTarget(e));
    if (item) {
      this.navigationBehavior.goto(item);
    }
  }
  constructor(inputs) {
    this.inputs = inputs;
    this.orientation = inputs.orientation;
    this.softDisabled = inputs.softDisabled;
    this.focusManager = new ListFocus(__spreadProps(__spreadValues({}, inputs), {
      focusMode: () => "roving"
    }));
    this.navigationBehavior = new ListNavigation(__spreadProps(__spreadValues({}, inputs), {
      focusMode: () => "roving",
      focusManager: this.focusManager
    }));
  }
  onKeydown(event) {
    if (this.disabled()) return;
    this.hasBeenInteracted.set(true);
    this._keydown().handle(event);
  }
  onPointerdown(event) {
    this.hasBeenInteracted.set(true);
  }
  onFocusIn(event) {
    this.hasBeenInteracted.set(true);
    const target = event && _getEventTarget(event);
    if (target instanceof Element) {
      this.focusManager.sync(this.inputs.getItem(target));
    }
  }
  onClick(event) {
    if (this.disabled() || event.pointerType === "") return;
    this._goto(event);
  }
  setDefaultState() {
    const firstItem = this.navigationBehavior.peekFirst({
      items: this.inputs.items()
    });
    if (firstItem) {
      this.inputs.activeItem.set(firstItem);
    }
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted()) return;
    if (this.inputs.items().length > 0) {
      this.setDefaultState();
    }
  }
};
var ToolbarWidgetPattern = class {
  inputs;
  id = () => this.inputs.id();
  element = () => this.inputs.element();
  disabled = () => this.inputs.disabled() || this.group()?.disabled() || false;
  group = () => this.inputs.group();
  toolbar = () => this.inputs.toolbar();
  tabIndex = computed2(() => this.toolbar().focusManager.getItemTabIndex(this));
  index = computed2(() => this.toolbar().inputs.items().indexOf(this) ?? -1);
  active = computed2(() => this.toolbar().activeItem() === this);
  constructor(inputs) {
    this.inputs = inputs;
  }
};
var ToolbarWidgetGroupPattern = class {
  inputs;
  disabled = () => this.inputs.disabled();
  toolbar = () => this.inputs.toolbar();
  constructor(inputs) {
    this.inputs = inputs;
  }
};

// node_modules/@angular/aria/fesm2022/toolbar.mjs
var Toolbar = class _Toolbar {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  textDirection = inject(Directionality).valueSignal;
  _itemPatterns = computed(() => this._collection.orderedItems().map((widget) => widget._pattern), ...ngDevMode ? [{
    debugName: "_itemPatterns"
  }] : []);
  orientation = input("horizontal", ...ngDevMode ? [{
    debugName: "orientation"
  }] : []);
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  wrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern = new ToolbarPattern(__spreadProps(__spreadValues({}, this), {
    items: this._itemPatterns,
    activeItem: signal(void 0),
    textDirection: this.textDirection,
    element: () => this._elementRef.nativeElement,
    getItem: (e) => this._getItem(e)
  }));
  constructor() {
    afterRenderEffect({
      write: () => this._pattern.setDefaultStateEffect()
    });
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  _getItem(element) {
    return this._itemPatterns().find((item) => item.element()?.contains(element));
  }
  static \u0275fac = function Toolbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Toolbar)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Toolbar,
    selectors: [["", "ngToolbar", ""]],
    hostAttrs: ["role", "toolbar"],
    hostVars: 3,
    hostBindings: function Toolbar_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Toolbar_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function Toolbar_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("pointerdown", function Toolbar_pointerdown_HostBindingHandler($event) {
          return ctx._pattern.onPointerdown($event);
        })("focusin", function Toolbar_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx._pattern.tabIndex())("aria-disabled", ctx._pattern.disabled())("aria-orientation", ctx._pattern.orientation());
      }
    },
    inputs: {
      orientation: [1, "orientation"],
      softDisabled: [1, "softDisabled"],
      disabled: [1, "disabled"],
      wrap: [1, "wrap"]
    },
    exportAs: ["ngToolbar"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Toolbar, [{
    type: Directive,
    args: [{
      selector: "[ngToolbar]",
      exportAs: "ngToolbar",
      host: {
        "role": "toolbar",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-orientation]": "_pattern.orientation()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(pointerdown)": "_pattern.onPointerdown($event)",
        "(focusin)": "_pattern.onFocusIn($event)"
      }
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
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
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
    wrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "wrap",
        required: false
      }]
    }]
  });
})();
var TOOLBAR_WIDGET_GROUP = new InjectionToken("TOOLBAR_WIDGET_GROUP");
var ToolbarWidget = class _ToolbarWidget {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _toolbar = inject(Toolbar);
  id = input(inject(_IdGenerator).getId("ng-toolbar-widget-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _toolbarPattern = computed(() => this._toolbar._pattern, ...ngDevMode ? [{
    debugName: "_toolbarPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  hardDisabled = computed(() => this._pattern.disabled() && !this._toolbar.softDisabled(), ...ngDevMode ? [{
    debugName: "hardDisabled"
  }] : []);
  _group = inject(TOOLBAR_WIDGET_GROUP, {
    optional: true
  });
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  _groupPattern = () => this._group?._pattern;
  _pattern = new ToolbarWidgetPattern(__spreadProps(__spreadValues({}, this), {
    group: this._groupPattern,
    toolbar: this._toolbarPattern,
    id: this.id,
    element: () => this.element
  }));
  ngOnInit() {
    this._toolbar._collection.register(this);
  }
  ngOnDestroy() {
    this._toolbar._collection.unregister(this);
  }
  static \u0275fac = function ToolbarWidget_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToolbarWidget)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ToolbarWidget,
    selectors: [["", "ngToolbarWidget", ""]],
    hostAttrs: ["ngToolbarWidget", ""],
    hostVars: 6,
    hostBindings: function ToolbarWidget_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx._pattern.id());
        \u0275\u0275attribute("data-active", ctx.active())("tabindex", ctx._pattern.tabIndex())("inert", ctx.hardDisabled() ? true : null)("disabled", ctx.hardDisabled() ? true : null)("aria-disabled", ctx._pattern.disabled());
      }
    },
    inputs: {
      id: [1, "id"],
      disabled: [1, "disabled"]
    },
    exportAs: ["ngToolbarWidget"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToolbarWidget, [{
    type: Directive,
    args: [{
      selector: "[ngToolbarWidget]",
      exportAs: "ngToolbarWidget",
      host: {
        "ngToolbarWidget": "",
        "[attr.data-active]": "active()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.inert]": "hardDisabled() ? true : null",
        "[attr.disabled]": "hardDisabled() ? true : null",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[id]": "_pattern.id()"
      }
    }]
  }], null, {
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
    }]
  });
})();
var ToolbarWidgetGroup = class _ToolbarWidgetGroup {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _toolbar = inject(Toolbar, {
    optional: true
  });
  _widgets = contentChildren(ToolbarWidget, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "_widgets"
  } : {}), {
    descendants: true
  }));
  _toolbarPattern = computed(() => this._toolbar?._pattern, ...ngDevMode ? [{
    debugName: "_toolbarPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  _itemPatterns = () => this._widgets().map((w) => w._pattern);
  _pattern = new ToolbarWidgetGroupPattern(__spreadProps(__spreadValues({}, this), {
    items: this._itemPatterns,
    toolbar: this._toolbarPattern
  }));
  constructor() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          if (!this._toolbar) {
            violations.push("ngToolbarWidgetGroup must be placed inside an ngToolbar container.");
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  static \u0275fac = function ToolbarWidgetGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToolbarWidgetGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ToolbarWidgetGroup,
    selectors: [["", "ngToolbarWidgetGroup", ""]],
    contentQueries: function ToolbarWidgetGroup_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._widgets, ToolbarWidget, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    inputs: {
      disabled: [1, "disabled"]
    },
    exportAs: ["ngToolbarWidgetGroup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: TOOLBAR_WIDGET_GROUP,
      useExisting: _ToolbarWidgetGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToolbarWidgetGroup, [{
    type: Directive,
    args: [{
      selector: "[ngToolbarWidgetGroup]",
      exportAs: "ngToolbarWidgetGroup",
      providers: [{
        provide: TOOLBAR_WIDGET_GROUP,
        useExisting: ToolbarWidgetGroup
      }]
    }]
  }], () => [], {
    _widgets: [{
      type: ContentChildren,
      args: [forwardRef(() => ToolbarWidget), __spreadProps(__spreadValues({}, {
        descendants: true
      }), {
        isSignal: true
      })]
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

export {
  Toolbar,
  ToolbarWidget,
  ToolbarWidgetGroup
};
//# debugId=18e59312-838a-5436-a456-a70a2184a0e8
//# sourceMappingURL=chunk-S7MWKSEE.js.map
