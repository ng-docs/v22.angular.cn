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
  reportViolations
} from "./chunk-VPCJHXHL.js";
import {
  Directionality,
  _IdGenerator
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
  effect,
  forwardRef,
  init_core,
  inject,
  input,
  model,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  ɵɵHostDirectivesFeature,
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

// node_modules/@angular/aria/fesm2022/accordion.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_accordion-chunk.mjs
var focusMode = () => "roving";
var AccordionGroupPattern = class {
  inputs;
  navigationBehavior;
  focusBehavior;
  expansionBehavior;
  constructor(inputs) {
    this.inputs = inputs;
    this.focusBehavior = new ListFocus(__spreadProps(__spreadValues({}, inputs), {
      focusMode
    }));
    this.navigationBehavior = new ListNavigation(__spreadProps(__spreadValues({}, inputs), {
      focusMode,
      focusManager: this.focusBehavior
    }));
    this.expansionBehavior = new ListExpansion(__spreadValues({}, inputs));
  }
  expandAll() {
    this.expansionBehavior.openAll();
  }
  collapseAll() {
    this.expansionBehavior.closeAll();
  }
  validate() {
    const violations = [];
    if (!this.inputs.multiExpandable()) {
      const expandedCount = this.inputs.items().filter((t) => t.expanded()).length;
      if (expandedCount > 1) {
        violations.push("ngAccordionGroup has multiExpandable set to false, but multiple ngAccordionTrigger panels are initially expanded.");
      }
    }
    return violations;
  }
};
var AccordionTriggerPattern = class {
  inputs;
  id;
  element = () => this.inputs.element();
  expandable = () => true;
  expanded;
  active = computed2(() => this.inputs.accordionGroup().inputs.activeItem() === this);
  controls;
  tabIndex = computed2(() => this.inputs.accordionGroup().focusBehavior.isFocusable(this) ? 0 : -1);
  disabled = computed2(() => this.inputs.disabled() || this.inputs.accordionGroup().inputs.disabled());
  hardDisabled = computed2(() => this.disabled() && !this.inputs.accordionGroup().inputs.softDisabled());
  _prevKey = computed2(() => {
    if (this.inputs.accordionGroup().inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.inputs.accordionGroup().inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  _nextKey = computed2(() => {
    if (this.inputs.accordionGroup().inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.inputs.accordionGroup().inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  keydown = computed2(() => {
    const group = this.inputs.accordionGroup();
    return new KeyboardEventManager().on(this._prevKey, () => group.navigationBehavior.prev(), {
      ignoreRepeat: false
    }).on(this._nextKey, () => group.navigationBehavior.next(), {
      ignoreRepeat: false
    }).on("Home", () => group.navigationBehavior.first()).on("End", () => group.navigationBehavior.last()).on(" ", () => this.toggle()).on("Enter", () => this.toggle());
  });
  click = computed2(() => {
    return new ClickEventManager().on(() => {
      const group = this.inputs.accordionGroup();
      group.navigationBehavior.goto(this);
      group.expansionBehavior.toggle(this);
    });
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
    this.expanded = inputs.expanded;
    this.controls = inputs.accordionPanelId;
  }
  onKeydown(event) {
    if (!this.active()) {
      this.inputs.accordionGroup().focusBehavior.focus(this, {
        focusElement: false
      });
    }
    this.keydown().handle(event);
  }
  onClick(event) {
    this.click().handle(event);
  }
  onFocus() {
    this.inputs.accordionGroup().focusBehavior.focus(this, {
      focusElement: false
    });
  }
  open() {
    this.inputs.accordionGroup().expansionBehavior.open(this);
  }
  close() {
    this.inputs.accordionGroup().expansionBehavior.close(this);
  }
  toggle() {
    this.inputs.accordionGroup().expansionBehavior.toggle(this);
  }
};

// node_modules/@angular/aria/fesm2022/accordion.mjs
var AccordionContent = class _AccordionContent {
  static \u0275fac = function AccordionContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionContent,
    selectors: [["ng-template", "ngAccordionContent", ""]],
    features: [\u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngAccordionContent]",
      hostDirectives: [DeferredContent]
    }]
  }], null, null);
})();
var AccordionPanel = class _AccordionPanel {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _deferredContentAware = inject(DeferredContentAware);
  _accordionContent = contentChild(AccordionContent, ...ngDevMode ? [{
    debugName: "_accordionContent"
  }] : []);
  id = input(inject(_IdGenerator).getId("ng-accordion-panel-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  visible = computed(() => this._pattern?.expanded() === true, ...ngDevMode ? [{
    debugName: "visible"
  }] : []);
  _pattern;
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
          if (!this._accordionContent()) {
            violations.push("ngAccordionPanel must have an ngAccordionContent to render.");
          }
          if (!this._pattern) {
            violations.push("ngAccordionPanel must have an ngAccordionTrigger to control it.");
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  expand() {
    this._pattern?.open();
  }
  collapse() {
    this._pattern?.close();
  }
  toggle() {
    this._pattern?.toggle();
  }
  static \u0275fac = function AccordionPanel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionPanel)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionPanel,
    selectors: [["", "ngAccordionPanel", ""]],
    contentQueries: function AccordionPanel_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._accordionContent, AccordionContent, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    hostAttrs: ["role", "region"],
    hostVars: 3,
    hostBindings: function AccordionPanel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id())("aria-labelledby", ctx._pattern?.id())("inert", !ctx.visible() ? true : null);
      }
    },
    inputs: {
      id: [1, "id"]
    },
    exportAs: ["ngAccordionPanel"],
    features: [\u0275\u0275HostDirectivesFeature([{
      directive: DeferredContentAware,
      inputs: ["preserveContent", "preserveContent"]
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionPanel, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionPanel]",
      exportAs: "ngAccordionPanel",
      hostDirectives: [{
        directive: DeferredContentAware,
        inputs: ["preserveContent"]
      }],
      host: {
        "role": "region",
        "[attr.id]": "id()",
        "[attr.aria-labelledby]": "_pattern?.id()",
        "[attr.inert]": "!visible() ? true : null"
      }
    }]
  }], () => [], {
    _accordionContent: [{
      type: ContentChild,
      args: [forwardRef(() => AccordionContent), {
        isSignal: true
      }]
    }],
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }]
  });
})();
var ACCORDION_GROUP = new InjectionToken("ACCORDION_GROUP");
var AccordionGroup = class _AccordionGroup {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  _triggerPatterns = computed(() => {
    return this._collection.orderedItems().map((t) => t._pattern);
  }, ...ngDevMode ? [{
    debugName: "_triggerPatterns"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  multiExpandable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multiExpandable"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  wrap = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern = new AccordionGroupPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this.element,
    activeItem: signal(void 0),
    items: this._triggerPatterns,
    orientation: () => "vertical"
  }));
  constructor() {
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          reportViolations(this._pattern.validate(), this.element);
        }
      });
    }
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  expandAll() {
    this._pattern.expandAll();
  }
  collapseAll() {
    this._pattern.collapseAll();
  }
  static \u0275fac = function AccordionGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionGroup,
    selectors: [["", "ngAccordionGroup", ""]],
    inputs: {
      disabled: [1, "disabled"],
      multiExpandable: [1, "multiExpandable"],
      softDisabled: [1, "softDisabled"],
      wrap: [1, "wrap"]
    },
    exportAs: ["ngAccordionGroup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: ACCORDION_GROUP,
      useExisting: _AccordionGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionGroup, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionGroup]",
      exportAs: "ngAccordionGroup",
      providers: [{
        provide: ACCORDION_GROUP,
        useExisting: AccordionGroup
      }]
    }]
  }], () => [], {
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    multiExpandable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multiExpandable",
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
var AccordionTrigger = class _AccordionTrigger {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _accordionGroup = inject(ACCORDION_GROUP);
  panel = input.required(...ngDevMode ? [{
    debugName: "panel"
  }] : []);
  id = input(inject(_IdGenerator).getId("ng-accordion-trigger-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  panelId = computed(() => this.panel().id(), ...ngDevMode ? [{
    debugName: "panelId"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  expanded = model(false, ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  _pattern = new AccordionTriggerPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this.element,
    accordionGroup: () => this._accordionGroup._pattern,
    accordionPanelId: this.panelId
  }));
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  constructor() {
    effect((onCleanup) => {
      const panel = this.panel();
      untracked(() => {
        panel._pattern = this._pattern;
        this._accordionGroup._collection.register(this);
      });
      onCleanup(() => {
        panel._pattern = void 0;
        this._accordionGroup._collection.unregister(this);
      });
    });
    if (this.element.tagName === "BUTTON" && !this.element.hasAttribute("type")) {
      this.element.setAttribute("type", "button");
    }
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          if (this.panel() && this.panel().element.contains(this.element)) {
            violations.push("ngAccordionTrigger must not be nested inside its controlled ngAccordionPanel, otherwise it will become unreachable when collapsed.");
          }
          if (this.panel() && this.panel()._pattern !== this._pattern) {
            violations.push("ngAccordionPanel is already controlled by another ngAccordionTrigger.");
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  expand() {
    this._pattern.open();
  }
  collapse() {
    this._pattern.close();
  }
  toggle() {
    this._pattern.toggle();
  }
  static \u0275fac = function AccordionTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionTrigger,
    selectors: [["", "ngAccordionTrigger", ""]],
    hostAttrs: ["role", "button", "ngAccordionTrigger", ""],
    hostVars: 7,
    hostBindings: function AccordionTrigger_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function AccordionTrigger_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function AccordionTrigger_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focus", function AccordionTrigger_focus_HostBindingHandler() {
          return ctx._pattern.onFocus();
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id());
        \u0275\u0275attribute("data-active", ctx.active())("aria-expanded", ctx.expanded())("aria-controls", ctx._pattern.controls())("aria-disabled", ctx._pattern.disabled())("disabled", ctx._pattern.hardDisabled() ? true : null)("tabindex", ctx._pattern.tabIndex());
      }
    },
    inputs: {
      panel: [1, "panel"],
      id: [1, "id"],
      disabled: [1, "disabled"],
      expanded: [1, "expanded"]
    },
    outputs: {
      expanded: "expandedChange"
    },
    exportAs: ["ngAccordionTrigger"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionTrigger, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionTrigger]",
      exportAs: "ngAccordionTrigger",
      host: {
        "[attr.data-active]": "active()",
        "role": "button",
        "[id]": "id()",
        "[attr.aria-expanded]": "expanded()",
        "[attr.aria-controls]": "_pattern.controls()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.disabled]": "_pattern.hardDisabled() ? true : null",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(focus)": "_pattern.onFocus()",
        "ngAccordionTrigger": ""
      }
    }]
  }], () => [], {
    panel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "panel",
        required: true
      }]
    }],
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
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }, {
      type: Output,
      args: ["expandedChange"]
    }]
  });
})();

export {
  AccordionContent,
  AccordionPanel,
  AccordionGroup,
  AccordionTrigger
};
//# debugId=bc574aa1-a258-5527-9975-58d95172a831
//# sourceMappingURL=chunk-EEOFVX7X.js.map
