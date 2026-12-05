import {
  ListExpansion
} from "./chunk-5ZEHKLTV.js";
import {
  ListSelection,
  ListTypeahead
} from "./chunk-PROTTCHA.js";
import {
  tabIndexTransform
} from "./chunk-LJFG5M5Y.js";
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
  Modifier,
  SortedCollection,
  computed as computed2,
  reportViolations,
  signal as signal2,
  sortDirectives
} from "./chunk-VPCJHXHL.js";
import {
  Directionality,
  _IdGenerator,
  _getEventTarget
} from "./chunk-OQQAJVND.js";
import {
  Directive,
  ElementRef,
  Input,
  Output,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  effect,
  init_core,
  inject,
  input,
  model,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵattribute,
  ɵɵdefineDirective,
  ɵɵdomProperty,
  ɵɵlistener
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/tree.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_tree-chunk.mjs
var TreeListFocus = class extends ListFocus {
  isFocusable(item) {
    return super.isFocusable(item) && item.visible();
  }
};
var Tree = class {
  inputs;
  navigationBehavior;
  selectionBehavior;
  typeaheadBehavior;
  focusBehavior;
  expansionBehavior;
  disabled = computed2(() => this.focusBehavior.isListDisabled());
  activeDescendant = computed2(() => this.focusBehavior.getActiveDescendant());
  tabIndex = computed2(() => this.focusBehavior.getListTabIndex());
  activeIndex = computed2(() => this.focusBehavior.activeIndex());
  _anchorIndex = signal2(0);
  _wrap = signal2(true);
  constructor(inputs) {
    this.inputs = inputs;
    this.focusBehavior = new TreeListFocus(inputs);
    this.selectionBehavior = new ListSelection(__spreadProps(__spreadValues({}, inputs), {
      focusManager: this.focusBehavior
    }));
    this.typeaheadBehavior = new ListTypeahead(__spreadProps(__spreadValues({}, inputs), {
      focusManager: this.focusBehavior
    }));
    this.expansionBehavior = new ListExpansion(inputs);
    this.navigationBehavior = new ListNavigation(__spreadProps(__spreadValues({}, inputs), {
      focusManager: this.focusBehavior,
      wrap: computed2(() => this._wrap() && this.inputs.wrap())
    }));
  }
  getItemTabindex(item) {
    return this.focusBehavior.getItemTabIndex(item);
  }
  first(opts) {
    this._navigate(opts, () => this.navigationBehavior.first(opts));
  }
  last(opts) {
    this._navigate(opts, () => this.navigationBehavior.last(opts));
  }
  next(opts) {
    this._navigate(opts, () => this.navigationBehavior.next(opts));
  }
  prev(opts) {
    this._navigate(opts, () => this.navigationBehavior.prev(opts));
  }
  firstChild(opts) {
    this._navigate(opts, () => {
      const item = this.inputs.activeItem();
      const items = item?.children?.() ?? [];
      return this.navigationBehavior.first(__spreadValues({
        items
      }, opts));
    });
  }
  lastChild(opts) {
    this._navigate(opts, () => {
      const item = this.inputs.activeItem();
      const items = item?.children?.() ?? [];
      return this.navigationBehavior.last(__spreadValues({
        items
      }, opts));
    });
  }
  nextSibling(opts) {
    this._navigate(opts, () => {
      const item = this.inputs.activeItem();
      const items = item?.parent?.()?.children?.() ?? [];
      return this.navigationBehavior.next(__spreadValues({
        items
      }, opts));
    });
  }
  prevSibling(opts) {
    this._navigate(opts, () => {
      const item = this.inputs.activeItem();
      const items = item?.parent?.()?.children?.() ?? [];
      return this.navigationBehavior.prev(__spreadValues({
        items
      }, opts));
    });
  }
  parent(opts) {
    this._navigate(opts, () => this.navigationBehavior.goto(this.inputs.activeItem()?.parent?.(), opts));
  }
  goto(item, opts) {
    this._navigate(opts, () => this.navigationBehavior.goto(item, opts));
  }
  sync(item) {
    this.focusBehavior.sync(item);
  }
  unfocus() {
    this.inputs.activeItem.set(void 0);
  }
  anchor(index) {
    this._anchorIndex.set(index);
  }
  search(char, opts) {
    this._navigate(opts, () => this.typeaheadBehavior.search(char));
  }
  isTyping() {
    return this.typeaheadBehavior.isTyping();
  }
  select(item) {
    this.selectionBehavior.select(item);
  }
  selectOne() {
    this.selectionBehavior.selectOne();
  }
  deselect(item) {
    this.selectionBehavior.deselect(item);
  }
  deselectAll() {
    this.selectionBehavior.deselectAll();
  }
  toggle(item) {
    this.selectionBehavior.toggle(item);
  }
  toggleOne() {
    this.selectionBehavior.toggleOne();
  }
  toggleAll() {
    this.selectionBehavior.toggleAll();
  }
  toggleExpansion(item) {
    item ??= this.inputs.activeItem();
    if (!item || !this.isFocusable(item)) return;
    if (this.isExpandable(item)) {
      this.expansionBehavior.toggle(item);
    }
  }
  expand(item) {
    if (this.isExpandable(item)) {
      this.expansionBehavior.open(item);
    }
  }
  collapse(item) {
    this.expansionBehavior.close(item);
  }
  expandSiblings(item) {
    item ??= this.inputs.activeItem();
    if (!item) return;
    const parent = item.parent?.();
    const siblings = parent ? parent.children?.() : this.inputs.items().filter((i) => !i.parent?.());
    siblings?.forEach((s) => this.expand(s));
  }
  expandAll() {
    this.expansionBehavior.openAll();
  }
  collapseAll() {
    this.expansionBehavior.closeAll();
  }
  isFocusable(item) {
    return this.focusBehavior.isFocusable(item);
  }
  isExpandable(item) {
    return this.expansionBehavior.isExpandable(item);
  }
  updateSelection(opts = {
    anchor: true
  }) {
    if (opts.toggle) {
      this.selectionBehavior.toggle();
    }
    if (opts.select) {
      this.selectionBehavior.select();
    }
    if (opts.selectOne) {
      this.selectionBehavior.selectOne();
    }
    if (opts.selectRange) {
      this.selectionBehavior.selectRange();
    }
    if (!opts.anchor) {
      this.anchor(this.selectionBehavior.rangeStartIndex());
    }
  }
  _navigate(opts = {}, operation) {
    if (opts?.selectRange) {
      this._wrap.set(false);
      this.selectionBehavior.rangeStartIndex.set(this._anchorIndex());
    }
    const moved = operation();
    if (moved) {
      this.updateSelection(opts);
    }
    this._wrap.set(true);
  }
};
var TreeItemPattern = class _TreeItemPattern {
  inputs;
  id = () => this.inputs.id();
  value = () => this.inputs.value();
  element = () => this.inputs.element();
  disabled = () => this.inputs.disabled();
  searchTerm = () => this.inputs.searchTerm();
  tree = () => this.inputs.tree();
  parent = computed2(() => {
    const parent = this.inputs.parent();
    return parent instanceof _TreeItemPattern ? parent : void 0;
  });
  children = () => this.inputs.children() ?? [];
  index = computed2(() => this.tree().inputs.items().indexOf(this));
  expandable = () => this.inputs.hasChildren();
  selectable = () => this.inputs.selectable();
  expanded;
  level = computed2(() => this.inputs.parent().level() + 1);
  visible = computed2(() => this.inputs.parent().expanded() && this.inputs.parent().visible());
  setsize = computed2(() => this.inputs.parent().children().length);
  posinset = computed2(() => this.inputs.parent().children().indexOf(this) + 1);
  active = computed2(() => this.tree().activeItem() === this);
  tabIndex = computed2(() => this.tree().treeBehavior.getItemTabindex(this));
  selected = computed2(() => {
    if (this.tree().nav()) {
      return void 0;
    }
    if (!this.selectable()) {
      return void 0;
    }
    return this.tree().value().includes(this.value());
  });
  current = computed2(() => {
    if (!this.tree().nav()) {
      return void 0;
    }
    if (!this.selectable()) {
      return void 0;
    }
    return this.tree().value().includes(this.value()) ? this.tree().currentType() : void 0;
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.expanded = inputs.expanded;
  }
};
var TreePattern = class {
  inputs;
  treeBehavior;
  hasBeenInteracted = signal2(false);
  level = () => 0;
  expanded = () => true;
  visible = () => true;
  tabIndex = computed2(() => this.treeBehavior.tabIndex());
  activeDescendant = computed2(() => this.treeBehavior.activeDescendant());
  children = computed2(() => this.inputs.items().filter((item) => item.level() === this.level() + 1));
  followFocus = computed2(() => this.inputs.selectionMode() === "follow");
  isRtl = computed2(() => this.textDirection() === "rtl");
  prevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.isRtl() ? "ArrowRight" : "ArrowLeft";
  });
  nextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.isRtl() ? "ArrowLeft" : "ArrowRight";
  });
  collapseKey = computed2(() => {
    if (this.inputs.orientation() === "horizontal") {
      return "ArrowUp";
    }
    return this.isRtl() ? "ArrowRight" : "ArrowLeft";
  });
  expandKey = computed2(() => {
    if (this.inputs.orientation() === "horizontal") {
      return "ArrowDown";
    }
    return this.isRtl() ? "ArrowLeft" : "ArrowRight";
  });
  dynamicSpaceKey = computed2(() => this.treeBehavior.isTyping() ? "" : " ");
  typeaheadRegexp = /^.$/;
  keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    const tree = this.treeBehavior;
    manager.on(this.prevKey, () => tree.prev({
      selectOne: this.followFocus()
    }), {
      ignoreRepeat: false
    }).on(this.nextKey, () => tree.next({
      selectOne: this.followFocus()
    }), {
      ignoreRepeat: false
    }).on("Home", () => tree.first({
      selectOne: this.followFocus()
    })).on("End", () => tree.last({
      selectOne: this.followFocus()
    })).on(this.typeaheadRegexp, (e) => tree.search(e.key, {
      selectOne: this.followFocus()
    })).on(Modifier.Shift, "*", () => tree.expandSiblings()).on(this.expandKey, () => this._expandOrFirstChild({
      selectOne: this.followFocus()
    })).on(this.collapseKey, () => this._collapseOrParent({
      selectOne: this.followFocus()
    }));
    if (this.inputs.multi()) {
      manager.on(Modifier.Any, "Shift", () => tree.anchor(this.treeBehavior.activeIndex())).on(Modifier.Shift, this.prevKey, () => tree.prev({
        selectRange: true
      }), {
        ignoreRepeat: false
      }).on(Modifier.Shift, this.nextKey, () => tree.next({
        selectRange: true
      }), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl | Modifier.Shift, Modifier.Meta | Modifier.Shift], "Home", () => tree.first({
        selectRange: true,
        anchor: false
      })).on([Modifier.Ctrl | Modifier.Shift, Modifier.Meta | Modifier.Shift], "End", () => tree.last({
        selectRange: true,
        anchor: false
      })).on(Modifier.Shift, "Enter", () => tree.updateSelection({
        selectRange: true,
        anchor: false
      })).on(Modifier.Shift, this.dynamicSpaceKey, () => tree.updateSelection({
        selectRange: true,
        anchor: false
      }));
    }
    if (!this.followFocus() && this.inputs.multi()) {
      manager.on(this.dynamicSpaceKey, () => tree.toggle()).on("Enter", () => tree.toggle(), {
        preventDefault: !this.nav()
      }).on([Modifier.Ctrl, Modifier.Meta], "A", () => tree.toggleAll());
    }
    if (!this.followFocus() && !this.inputs.multi()) {
      manager.on(this.dynamicSpaceKey, () => tree.selectOne());
      manager.on("Enter", () => tree.selectOne(), {
        preventDefault: !this.nav()
      });
    }
    if (this.inputs.multi() && this.followFocus()) {
      manager.on([Modifier.Ctrl, Modifier.Meta], this.prevKey, () => tree.prev(), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl, Modifier.Meta], this.nextKey, () => tree.next(), {
        ignoreRepeat: false
      }).on([Modifier.Ctrl, Modifier.Meta], this.expandKey, () => this._expandOrFirstChild()).on([Modifier.Ctrl, Modifier.Meta], this.collapseKey, () => this._collapseOrParent()).on([Modifier.Ctrl, Modifier.Meta], " ", () => tree.toggle()).on([Modifier.Ctrl, Modifier.Meta], "Enter", () => tree.toggle()).on([Modifier.Ctrl, Modifier.Meta], "Home", () => tree.first()).on([Modifier.Ctrl, Modifier.Meta], "End", () => tree.last()).on([Modifier.Ctrl, Modifier.Meta], "A", () => {
        tree.toggleAll();
        tree.select();
      });
    }
    return manager;
  });
  clickManager = computed2(() => {
    const manager = new ClickEventManager();
    if (this.multi()) {
      manager.on(Modifier.Shift, (e) => this.goto(e, {
        selectRange: true
      }));
    }
    if (!this.multi()) {
      return manager.on((e) => this.goto(e, {
        selectOne: true
      }));
    }
    if (this.multi() && this.followFocus()) {
      return manager.on((e) => this.goto(e, {
        selectOne: true
      })).on(Modifier.Ctrl, (e) => this.goto(e, {
        toggle: true
      }));
    }
    if (this.multi() && !this.followFocus()) {
      return manager.on((e) => this.goto(e, {
        toggle: true
      }));
    }
    return manager;
  });
  id = () => this.inputs.id();
  element = () => this.inputs.element();
  nav = () => this.inputs.nav();
  currentType = () => this.inputs.currentType();
  items = () => this.inputs.items();
  focusMode = () => this.inputs.focusMode();
  disabled = () => this.inputs.disabled();
  activeItem;
  softDisabled = () => this.inputs.softDisabled();
  wrap = () => this.inputs.wrap();
  orientation = () => this.inputs.orientation();
  textDirection = () => this.inputs.textDirection();
  multi = computed2(() => this.nav() ? false : this.inputs.multi());
  selectionMode = () => this.inputs.selectionMode();
  typeaheadDelay = () => this.inputs.typeaheadDelay();
  value;
  constructor(inputs) {
    this.inputs = inputs;
    this.activeItem = inputs.activeItem;
    this.value = inputs.value;
    this.treeBehavior = new Tree(__spreadProps(__spreadValues({}, inputs), {
      multi: this.multi,
      multiExpandable: () => true
    }));
  }
  validate() {
    const violations = [];
    if (!this.inputs.multi() && this.inputs.value().length > 1) {
      violations.push(`A single-select tree should not have multiple selected options. Selected options: ${this.inputs.value().join(", ")}`);
    }
    const values = this.inputs.items().map((t) => t.value());
    const duplicates = values.filter((val, idx) => values.indexOf(val) !== idx);
    if (duplicates.length > 0) {
      violations.push(`Duplicate tree item value '${duplicates[0]}' detected inside ngTree.`);
    }
    return violations;
  }
  setDefaultState() {
    let firstItem;
    for (const item of this.inputs.items()) {
      if (!item.visible()) continue;
      if (!this.treeBehavior.isFocusable(item)) continue;
      if (firstItem === void 0) {
        firstItem = item;
      }
      if (item.selected()) {
        this.activeItem.set(item);
        return;
      }
    }
    if (firstItem !== void 0) {
      this.activeItem.set(firstItem);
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
    if (event) {
      this.treeBehavior.sync(this._getItem(event));
    }
  }
  goto(e, opts) {
    const item = this._getItem(e);
    if (!item) return;
    this.treeBehavior.goto(item, opts);
    this.treeBehavior.toggleExpansion(item);
  }
  _expandOrFirstChild(opts) {
    const item = this.treeBehavior.inputs.activeItem();
    if (item && this.treeBehavior.isExpandable(item) && !item.expanded()) {
      this.treeBehavior.expand(item);
    } else {
      this.treeBehavior.firstChild(opts);
    }
  }
  _collapseOrParent(opts) {
    const item = this.treeBehavior.inputs.activeItem();
    if (item && this.treeBehavior.isExpandable(item) && item.expanded()) {
      this.treeBehavior.collapse(item);
    } else {
      this.treeBehavior.parent(opts);
    }
  }
  _getItem(event) {
    const target = _getEventTarget(event);
    if (!(target instanceof Element)) {
      return;
    }
    const element = target.closest('[role="treeitem"]');
    return element ? this.inputs.items().find((i) => i.element() === element) : void 0;
  }
};

// node_modules/@angular/aria/fesm2022/tree.mjs
var Tree2 = class _Tree {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _collection = new SortedCollection();
  id = input(inject(_IdGenerator).getId("ng-tree-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  orientation = input("vertical", ...ngDevMode ? [{
    debugName: "orientation"
  }] : []);
  multi = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multi"
  } : {}), {
    transform: booleanAttribute
  }));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  selectionMode = input("explicit", ...ngDevMode ? [{
    debugName: "selectionMode"
  }] : []);
  focusMode = input("roving", ...ngDevMode ? [{
    debugName: "focusMode"
  }] : []);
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
  typeaheadDelay = input(500, ...ngDevMode ? [{
    debugName: "typeaheadDelay"
  }] : []);
  tabIndex = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "tabIndex"
  } : {}), {
    alias: "tabindex",
    transform: tabIndexTransform
  }));
  value = model([], ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  nav = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "nav"
  } : {}), {
    transform: booleanAttribute
  }));
  currentType = input("page", ...ngDevMode ? [{
    debugName: "currentType"
  }] : []);
  _pattern;
  activeDescendant;
  constructor() {
    const inputs = __spreadProps(__spreadValues({}, this), {
      id: this.id,
      items: computed(() => this._collection.orderedItems().map((item) => item._pattern)),
      activeItem: signal(void 0),
      element: () => this.element
    });
    this._pattern = new TreePattern(inputs);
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
          this._pattern.treeBehavior.unfocus();
          this._pattern.setDefaultState();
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
  static \u0275fac = function Tree_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Tree)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Tree,
    selectors: [["", "ngTree", ""]],
    hostAttrs: ["role", "tree"],
    hostVars: 6,
    hostBindings: function Tree_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Tree_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function Tree_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focusin", function Tree_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275domProperty("tabIndex", ctx.tabIndex() !== void 0 ? ctx.tabIndex() : ctx._pattern.tabIndex());
        \u0275\u0275attribute("id", ctx.id())("aria-orientation", ctx._pattern.orientation())("aria-multiselectable", ctx._pattern.multi())("aria-disabled", ctx._pattern.disabled())("aria-activedescendant", ctx._pattern.activeDescendant());
      }
    },
    inputs: {
      id: [1, "id"],
      orientation: [1, "orientation"],
      multi: [1, "multi"],
      disabled: [1, "disabled"],
      selectionMode: [1, "selectionMode"],
      focusMode: [1, "focusMode"],
      wrap: [1, "wrap"],
      softDisabled: [1, "softDisabled"],
      typeaheadDelay: [1, "typeaheadDelay"],
      tabIndex: [1, "tabindex", "tabIndex"],
      value: [1, "value"],
      nav: [1, "nav"],
      currentType: [1, "currentType"]
    },
    outputs: {
      value: "valueChange"
    },
    exportAs: ["ngTree"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Tree2, [{
    type: Directive,
    args: [{
      selector: "[ngTree]",
      exportAs: "ngTree",
      host: {
        "role": "tree",
        "[attr.id]": "id()",
        "[attr.aria-orientation]": "_pattern.orientation()",
        "[attr.aria-multiselectable]": "_pattern.multi()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-activedescendant]": "_pattern.activeDescendant()",
        "[tabindex]": "tabIndex() !== undefined ? tabIndex() : _pattern.tabIndex()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(focusin)": "_pattern.onFocusIn($event)"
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
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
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
    focusMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "focusMode",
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
    typeaheadDelay: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "typeaheadDelay",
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
    }],
    nav: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "nav",
        required: false
      }]
    }],
    currentType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "currentType",
        required: false
      }]
    }]
  });
})();
var TreeItemGroup = class _TreeItemGroup {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _deferredContent = inject(DeferredContent);
  _unorderedItems = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{
    debugName: "_unorderedItems"
  }] : []);
  _childPatterns = computed(() => [...this._unorderedItems()].sort(sortDirectives).map((c) => c._pattern), ...ngDevMode ? [{
    debugName: "_childPatterns"
  }] : []);
  ownedBy = input.required(...ngDevMode ? [{
    debugName: "ownedBy"
  }] : []);
  constructor() {
    effect((onCleanup) => {
      const owner = this.ownedBy();
      untracked(() => {
        this._deferredContent.deferredContentAware.set(owner);
        owner._register(this);
      });
      onCleanup(() => owner._unregister());
    });
  }
  _register(child) {
    this._unorderedItems().add(child);
    this._unorderedItems.set(new Set(this._unorderedItems()));
  }
  _unregister(child) {
    this._unorderedItems().delete(child);
    this._unorderedItems.set(new Set(this._unorderedItems()));
  }
  static \u0275fac = function TreeItemGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreeItemGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _TreeItemGroup,
    selectors: [["ng-template", "ngTreeItemGroup", ""]],
    inputs: {
      ownedBy: [1, "ownedBy"]
    },
    exportAs: ["ngTreeItemGroup"],
    features: [\u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TreeItemGroup, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngTreeItemGroup]",
      exportAs: "ngTreeItemGroup",
      hostDirectives: [DeferredContent]
    }]
  }], () => [], {
    ownedBy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ownedBy",
        required: true
      }]
    }]
  });
})();
var TreeItem = class _TreeItem extends DeferredContentAware {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _group = signal(void 0, ...ngDevMode ? [{
    debugName: "_group"
  }] : []);
  id = input(inject(_IdGenerator).getId("ng-tree-item-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  value = input.required(...ngDevMode ? [{
    debugName: "value"
  }] : []);
  parent = input.required(...ngDevMode ? [{
    debugName: "parent"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  selectable = input(true, ...ngDevMode ? [{
    debugName: "selectable"
  }] : []);
  expanded = model(false, ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  label = input(...ngDevMode ? [void 0, {
    debugName: "label"
  }] : []);
  searchTerm = computed(() => this.label() ?? this.element.textContent, ...ngDevMode ? [{
    debugName: "searchTerm"
  }] : []);
  tree = computed(() => {
    if (this.parent() instanceof Tree2) {
      return this.parent();
    }
    return this.parent().ownedBy().tree();
  }, ...ngDevMode ? [{
    debugName: "tree"
  }] : []);
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  level = computed(() => this._pattern.level(), ...ngDevMode ? [{
    debugName: "level"
  }] : []);
  selected = computed(() => this._pattern.selected(), ...ngDevMode ? [{
    debugName: "selected"
  }] : []);
  visible = computed(() => this._pattern.visible(), ...ngDevMode ? [{
    debugName: "visible"
  }] : []);
  _expanded = computed(() => this._pattern.expandable() ? this._pattern.expanded() : void 0, ...ngDevMode ? [{
    debugName: "_expanded"
  }] : []);
  _pattern;
  constructor() {
    super();
    effect((onCleanup) => {
      const parent = this.parent();
      const tree = this.tree();
      untracked(() => {
        if (parent instanceof TreeItemGroup) {
          parent._register(this);
        }
        tree._collection.register(this);
      });
      onCleanup(() => {
        if (parent instanceof TreeItemGroup) {
          parent._unregister(this);
        }
        tree._collection.unregister(this);
      });
    });
    afterRenderEffect({
      write: () => {
        this.contentVisible.set(this._pattern.expanded());
      }
    });
  }
  ngOnInit() {
    const treePattern = computed(() => this.tree()._pattern, ...ngDevMode ? [{
      debugName: "treePattern"
    }] : []);
    const parentPattern = computed(() => {
      if (this.parent() instanceof Tree2) {
        return treePattern();
      }
      return this.parent().ownedBy()._pattern;
    }, ...ngDevMode ? [{
      debugName: "parentPattern"
    }] : []);
    this._pattern = new TreeItemPattern(__spreadProps(__spreadValues({}, this), {
      tree: treePattern,
      parent: parentPattern,
      children: computed(() => this._group()?._childPatterns()),
      hasChildren: computed(() => !!this._group()),
      element: () => this.element,
      searchTerm: () => this.searchTerm() ?? ""
    }));
  }
  _register(group) {
    this._group.set(group);
  }
  _unregister() {
    this._group.set(void 0);
  }
  static \u0275fac = function TreeItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TreeItem)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _TreeItem,
    selectors: [["", "ngTreeItem", ""]],
    hostAttrs: ["role", "treeitem"],
    hostVars: 10,
    hostBindings: function TreeItem_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx._pattern.id());
        \u0275\u0275attribute("data-active", ctx.active())("aria-expanded", ctx._expanded())("aria-selected", ctx.selected())("aria-current", ctx._pattern.current())("aria-disabled", ctx._pattern.disabled())("aria-level", ctx.level())("aria-setsize", ctx._pattern.setsize())("aria-posinset", ctx._pattern.posinset())("tabindex", ctx._pattern.tabIndex());
      }
    },
    inputs: {
      id: [1, "id"],
      value: [1, "value"],
      parent: [1, "parent"],
      disabled: [1, "disabled"],
      selectable: [1, "selectable"],
      expanded: [1, "expanded"],
      label: [1, "label"]
    },
    outputs: {
      expanded: "expandedChange"
    },
    exportAs: ["ngTreeItem"],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TreeItem, [{
    type: Directive,
    args: [{
      selector: "[ngTreeItem]",
      exportAs: "ngTreeItem",
      host: {
        "[attr.data-active]": "active()",
        "role": "treeitem",
        "[id]": "_pattern.id()",
        "[attr.aria-expanded]": "_expanded()",
        "[attr.aria-selected]": "selected()",
        "[attr.aria-current]": "_pattern.current()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-level]": "level()",
        "[attr.aria-setsize]": "_pattern.setsize()",
        "[attr.aria-posinset]": "_pattern.posinset()",
        "[attr.tabindex]": "_pattern.tabIndex()"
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
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: true
      }]
    }],
    parent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "parent",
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
    selectable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectable",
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
  Tree2 as Tree,
  TreeItemGroup,
  TreeItem
};
//# debugId=25eb35c4-d634-58d1-b3e6-e879bb263dd2
//# sourceMappingURL=chunk-PEEFXUEC.js.map
