import {
  List
} from "./chunk-QIFK65DR.js";
import {
  tabIndexTransform
} from "./chunk-LJFG5M5Y.js";
import {
  ClickEventManager
} from "./chunk-BGW5QBMJ.js";
import {
  KeyboardEventManager,
  Modifier,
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
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  Output,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  init_core,
  inject,
  input,
  model,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵdefineDirective,
  ɵɵlistener
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/listbox.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_option-chunk.mjs
var ListboxPattern = class {
  inputs;
  listBehavior;
  hasBeenInteracted = signal2(false);
  orientation;
  disabled = computed2(() => this.listBehavior.disabled());
  readonly;
  tabIndex = computed2(() => this.listBehavior.tabIndex());
  activeDescendant = computed2(() => this.listBehavior.activeDescendant());
  multi;
  setsize = computed2(() => this.inputs.items().length);
  followFocus = computed2(() => this.inputs.selectionMode() === "follow");
  wrap = signal2(true);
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
  dynamicSpaceKey = computed2(() => this.listBehavior.isTyping() ? "" : " ");
  typeaheadRegexp = /^.$/;
  keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    if (this.readonly()) {
      return manager.on(this.prevKey, () => this.listBehavior.prev(), {
        ignoreRepeat: false
      }).on(this.nextKey, () => this.listBehavior.next(), {
        ignoreRepeat: false
      }).on("Home", () => this.listBehavior.first()).on("End", () => this.listBehavior.last()).on(this.typeaheadRegexp, (e) => this.listBehavior.search(e.key));
    }
    if (!this.followFocus()) {
      manager.on(this.prevKey, () => this.listBehavior.prev(), {
        ignoreRepeat: false
      }).on(this.nextKey, () => this.listBehavior.next(), {
        ignoreRepeat: false
      }).on("Home", () => this.listBehavior.first()).on("End", () => this.listBehavior.last()).on(this.typeaheadRegexp, (e) => this.listBehavior.search(e.key));
    }
    if (this.followFocus()) {
      manager.on(this.prevKey, () => this.listBehavior.prev({
        selectOne: true
      }), {
        ignoreRepeat: false
      }).on(this.nextKey, () => this.listBehavior.next({
        selectOne: true
      }), {
        ignoreRepeat: false
      }).on("Home", () => this.listBehavior.first({
        selectOne: true
      })).on("End", () => this.listBehavior.last({
        selectOne: true
      })).on(this.typeaheadRegexp, (e) => this.listBehavior.search(e.key, {
        selectOne: true
      }));
    }
    if (this.inputs.multi()) {
      manager.on(Modifier.Any, "Shift", () => this.listBehavior.anchor(this.listBehavior.activeIndex())).on(Modifier.Shift, this.prevKey, () => this.listBehavior.prev({
        selectRange: true
      }), {
        ignoreRepeat: false
      }).on(Modifier.Shift, this.nextKey, () => this.listBehavior.next({
        selectRange: true
      }), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl | Modifier.Shift, Modifier.Meta | Modifier.Shift], "Home", () => this.listBehavior.first({
        selectRange: true,
        anchor: false
      })).on([Modifier.Ctrl | Modifier.Shift, Modifier.Meta | Modifier.Shift], "End", () => this.listBehavior.last({
        selectRange: true,
        anchor: false
      })).on(Modifier.Shift, "Enter", () => this.listBehavior.updateSelection({
        selectRange: true,
        anchor: false
      })).on(Modifier.Shift, this.dynamicSpaceKey, () => this.listBehavior.updateSelection({
        selectRange: true,
        anchor: false
      }));
    }
    if (!this.followFocus() && this.inputs.multi()) {
      manager.on(this.dynamicSpaceKey, () => this.listBehavior.toggle()).on("Enter", () => this.listBehavior.toggle()).on([Modifier.Ctrl, Modifier.Meta], "A", () => this.listBehavior.toggleAll());
    }
    if (!this.followFocus() && !this.inputs.multi()) {
      manager.on(this.dynamicSpaceKey, () => this.listBehavior.toggleOne());
      manager.on("Enter", () => this.listBehavior.toggleOne());
    }
    if (this.inputs.multi() && this.followFocus()) {
      manager.on([Modifier.Ctrl, Modifier.Meta], this.prevKey, () => this.listBehavior.prev(), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl, Modifier.Meta], this.nextKey, () => this.listBehavior.next(), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl, Modifier.Meta], " ", () => this.listBehavior.toggle()).on([Modifier.Ctrl, Modifier.Meta], "Enter", () => this.listBehavior.toggle()).on([Modifier.Ctrl, Modifier.Meta], "Home", () => this.listBehavior.first()).on([Modifier.Ctrl, Modifier.Meta], "End", () => this.listBehavior.last()).on([Modifier.Ctrl, Modifier.Meta], "A", () => {
        this.listBehavior.toggleAll();
        this.listBehavior.select();
      });
    }
    return manager;
  });
  clickManager = computed2(() => {
    const manager = new ClickEventManager();
    if (this.readonly()) {
      return manager.on((e) => this.listBehavior.goto(this._getItem(e)));
    }
    if (this.multi()) {
      manager.on(Modifier.Shift, (e) => this.listBehavior.goto(this._getItem(e), {
        selectRange: true
      }));
    }
    if (!this.multi() && this.followFocus()) {
      return manager.on((e) => this.listBehavior.goto(this._getItem(e), {
        selectOne: true
      }));
    }
    if (!this.multi() && !this.followFocus()) {
      return manager.on((e) => this.listBehavior.goto(this._getItem(e), {
        toggle: true
      }));
    }
    if (this.multi() && this.followFocus()) {
      return manager.on((e) => this.listBehavior.goto(this._getItem(e), {
        selectOne: true
      })).on(Modifier.Ctrl, (e) => this.listBehavior.goto(this._getItem(e), {
        toggle: true
      }));
    }
    if (this.multi() && !this.followFocus()) {
      return manager.on((e) => this.listBehavior.goto(this._getItem(e), {
        toggle: true
      }));
    }
    return manager;
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.readonly = inputs.readonly;
    this.orientation = inputs.orientation;
    this.multi = inputs.multi;
    this.listBehavior = new List(inputs);
  }
  validate() {
    const violations = [];
    if (!this.inputs.multi() && this.inputs.value().length > 1) {
      violations.push(`A single-select listbox should not have multiple selected options. Selected options: ${this.inputs.value().join(", ")}`);
    }
    const values = this.inputs.items().map((o) => o.value());
    const duplicates = values.filter((val, idx) => values.indexOf(val) !== idx);
    if (duplicates.length > 0) {
      violations.push(`Duplicate option value '${duplicates[0]}' detected inside ngListbox.`);
    }
    const ids = this.inputs.items().map((o) => o.id());
    const duplicateIds = ids.filter((id, idx) => ids.indexOf(id) !== idx);
    if (duplicateIds.length > 0) {
      violations.push(`Duplicate option ID '${duplicateIds[0]}' detected inside ngListbox.`);
    }
    return violations;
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
    if (event) {
      this.listBehavior.sync(this._getItem(event));
    }
  }
  setDefaultState() {
    let firstItem = null;
    for (const item of this.inputs.items()) {
      if (this.listBehavior.isFocusable(item)) {
        if (!firstItem) {
          firstItem = item;
        }
        if (item.selected()) {
          this.inputs.activeItem.set(item);
          return;
        }
      }
    }
    if (firstItem) {
      this.inputs.activeItem.set(firstItem);
      if (this.followFocus()) {
        this.listBehavior.select();
      }
    }
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted()) return;
    this.setDefaultState();
  }
  _getItem(e) {
    const target = _getEventTarget(e);
    if (!(target instanceof Element)) {
      return;
    }
    const element = target.closest('[role="option"]');
    return element ? this.inputs.items().find((i) => i.element() === element) : void 0;
  }
};
var OptionPattern = class {
  id;
  value;
  index = computed2(() => this.listbox()?.inputs.items().indexOf(this) ?? -1);
  active = computed2(() => this.listbox()?.inputs.activeItem() === this);
  selected = computed2(() => this.listbox()?.inputs.value().includes(this.value()));
  selectable = () => true;
  disabled;
  searchTerm;
  listbox;
  tabIndex = computed2(() => this.listbox()?.listBehavior.getItemTabindex(this));
  element;
  constructor(args) {
    this.id = args.id;
    this.value = args.value;
    this.listbox = args.listbox;
    this.element = args.element;
    this.disabled = args.disabled;
    this.searchTerm = args.searchTerm;
  }
};

// node_modules/@angular/aria/fesm2022/listbox.mjs
var LISTBOX = new InjectionToken("LISTBOX");
var Listbox = class _Listbox {
  id = input(inject(_IdGenerator).getId("ng-listbox-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  textDirection = inject(Directionality).valueSignal.asReadonly();
  orientation = input("vertical", ...ngDevMode ? [{
    debugName: "orientation"
  }] : []);
  multi = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multi"
  } : {}), {
    transform: booleanAttribute
  }));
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
  typeaheadDelay = input(500, ...ngDevMode ? [{
    debugName: "typeaheadDelay"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  readonly = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "readonly"
  } : {}), {
    transform: booleanAttribute
  }));
  tabIndex = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "tabIndex"
  } : {}), {
    alias: "tabindex",
    transform: tabIndexTransform
  }));
  value = model([], ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  _pattern;
  activeDescendant;
  _orderedItemPatterns = computed(() => this._collection.orderedItems().map((option) => option._pattern), ...ngDevMode ? [{
    debugName: "_orderedItemPatterns"
  }] : []);
  constructor() {
    const inputs = __spreadProps(__spreadValues({}, this), {
      id: this.id,
      items: this._orderedItemPatterns,
      activeItem: signal(void 0),
      textDirection: this.textDirection,
      element: () => this._elementRef.nativeElement
    });
    this._pattern = new ListboxPattern(inputs);
    this.activeDescendant = computed(() => this._pattern.activeDescendant(), ...ngDevMode ? [{
      debugName: "activeDescendant"
    }] : []);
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
    afterRenderEffect({
      write: () => this._pattern.setDefaultStateEffect()
    });
    afterRenderEffect({
      write: () => {
        const items = inputs.items();
        const activeItem = untracked(() => inputs.activeItem());
        if (activeItem && !items.some((i) => i === activeItem)) {
          this._pattern.listBehavior.unfocus();
          this._pattern.setDefaultState();
        }
      }
    });
    afterRenderEffect({
      write: () => {
        const items = inputs.items();
        const value = untracked(() => this.value());
        if (items && value.some((v) => !items.some((i) => i.value() === v))) {
          this.value.set(value.filter((v) => items.some((i) => i.value() === v)));
        }
      }
    });
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  scrollActiveItemIntoView(options = {
    block: "nearest"
  }) {
    this._pattern.inputs.activeItem()?.element()?.scrollIntoView(options);
  }
  gotoFirst() {
    this._pattern.listBehavior.first();
  }
  gotoIndex(index) {
    const patterns = this._orderedItemPatterns();
    const item = patterns[Math.min(Math.max(index, 0), patterns.length - 1)];
    if (item) {
      this._pattern.listBehavior.goto(item);
    }
  }
  static \u0275fac = function Listbox_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Listbox)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Listbox,
    selectors: [["", "ngListbox", ""]],
    hostAttrs: ["role", "listbox"],
    hostVars: 7,
    hostBindings: function Listbox_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Listbox_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function Listbox_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focusin", function Listbox_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id())("tabindex", ctx.tabIndex() !== void 0 ? ctx.tabIndex() : ctx._pattern.tabIndex())("aria-readonly", ctx._pattern.readonly())("aria-disabled", ctx._pattern.disabled())("aria-orientation", ctx._pattern.orientation())("aria-multiselectable", ctx._pattern.multi())("aria-activedescendant", ctx._pattern.activeDescendant());
      }
    },
    inputs: {
      id: [1, "id"],
      orientation: [1, "orientation"],
      multi: [1, "multi"],
      wrap: [1, "wrap"],
      softDisabled: [1, "softDisabled"],
      focusMode: [1, "focusMode"],
      selectionMode: [1, "selectionMode"],
      typeaheadDelay: [1, "typeaheadDelay"],
      disabled: [1, "disabled"],
      readonly: [1, "readonly"],
      tabIndex: [1, "tabindex", "tabIndex"],
      value: [1, "value"]
    },
    outputs: {
      value: "valueChange"
    },
    exportAs: ["ngListbox"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: LISTBOX,
      useExisting: _Listbox
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Listbox, [{
    type: Directive,
    args: [{
      selector: "[ngListbox]",
      exportAs: "ngListbox",
      host: {
        "role": "listbox",
        "[attr.id]": "id()",
        "[attr.tabindex]": "tabIndex() !== undefined ? tabIndex() : _pattern.tabIndex()",
        "[attr.aria-readonly]": "_pattern.readonly()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-orientation]": "_pattern.orientation()",
        "[attr.aria-multiselectable]": "_pattern.multi()",
        "[attr.aria-activedescendant]": "_pattern.activeDescendant()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(focusin)": "_pattern.onFocusIn($event)"
      },
      providers: [{
        provide: LISTBOX,
        useExisting: Listbox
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
    orientation: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "orientation",
        required: false
      }]
    }],
    multi: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multi",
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
    typeaheadDelay: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "typeaheadDelay",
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
    readonly: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "readonly",
        required: false
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabindex",
        required: false
      }]
    }],
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }, {
      type: Output,
      args: ["valueChange"]
    }]
  });
})();
var Option = class _Option {
  element = inject(ElementRef).nativeElement;
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  _listbox = inject(LISTBOX);
  id = input(inject(_IdGenerator).getId("ng-option-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _listboxPattern = computed(() => this._listbox._pattern, ...ngDevMode ? [{
    debugName: "_listboxPattern"
  }] : []);
  value = input.required(...ngDevMode ? [{
    debugName: "value"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  label = input(...ngDevMode ? [void 0, {
    debugName: "label"
  }] : []);
  selected = computed(() => this._pattern.selected(), ...ngDevMode ? [{
    debugName: "selected"
  }] : []);
  _pattern = new OptionPattern(__spreadProps(__spreadValues({}, this), {
    id: this.id,
    value: this.value,
    listbox: this._listboxPattern,
    element: () => this.element,
    searchTerm: () => this.label() ?? ""
  }));
  ngOnInit() {
    this._listbox._collection.register(this);
  }
  ngOnDestroy() {
    this._listbox._collection.unregister(this);
  }
  static \u0275fac = function Option_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Option)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Option,
    selectors: [["", "ngOption", ""]],
    hostAttrs: ["role", "option"],
    hostVars: 5,
    hostBindings: function Option_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("data-active", ctx.active())("id", ctx._pattern.id())("tabindex", ctx._pattern.tabIndex())("aria-selected", ctx._pattern.selected())("aria-disabled", ctx._pattern.disabled());
      }
    },
    inputs: {
      id: [1, "id"],
      value: [1, "value"],
      disabled: [1, "disabled"],
      label: [1, "label"]
    },
    exportAs: ["ngOption"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Option, [{
    type: Directive,
    args: [{
      selector: "[ngOption]",
      exportAs: "ngOption",
      host: {
        "role": "option",
        "[attr.data-active]": "active()",
        "[attr.id]": "_pattern.id()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.aria-selected]": "_pattern.selected()",
        "[attr.aria-disabled]": "_pattern.disabled()"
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
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: true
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
    label: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "label",
        required: false
      }]
    }]
  });
})();

export {
  Listbox,
  Option
};
//# debugId=d340239b-f7e7-5e8e-b2d2-016b3a396601
//# sourceMappingURL=chunk-3II5AZHQ.js.map
