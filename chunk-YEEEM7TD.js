import {
  List
} from "./chunk-QIFK65DR.js";
import {
  DeferredContent,
  DeferredContentAware
} from "./chunk-XEPVT4S5.js";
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
  Directive,
  ElementRef,
  InjectionToken,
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
  output,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  ɵɵHostDirectivesFeature,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵdefineDirective,
  ɵɵlistener
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/menu.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_menu-chunk.mjs
var MenuPattern = class _MenuPattern {
  inputs;
  id;
  role = () => "menu";
  disabled = () => this.inputs.disabled();
  visible = computed2(() => this.inputs.parent() ? !!this.inputs.parent()?.expanded() : true);
  listBehavior;
  isFocused = signal2(false);
  hasBeenInteracted = signal2(false);
  hasBeenHovered = signal2(false);
  items = () => this.inputs.items();
  _openTimeout;
  _closeTimeout;
  tabIndex = () => this.listBehavior.tabIndex();
  shouldFocus = computed2(() => {
    const root = this.root();
    if (root instanceof MenuTriggerPattern) {
      return true;
    }
    if (root instanceof MenuBarPattern || root instanceof _MenuPattern) {
      return root.isFocused();
    }
    return false;
  });
  _expandKey = computed2(() => {
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  _collapseKey = computed2(() => {
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  dynamicSpaceKey = computed2(() => this.listBehavior.isTyping() ? "" : " ");
  typeaheadRegexp = /^.$/;
  root = computed2(() => {
    const parent = this.inputs.parent();
    if (!parent) {
      return this;
    }
    if (parent instanceof MenuTriggerPattern) {
      return parent;
    }
    const grandparent = parent.inputs.parent();
    if (grandparent instanceof MenuBarPattern) {
      return grandparent;
    }
    return grandparent?.root();
  });
  keydownManager = computed2(() => {
    return new KeyboardEventManager().on("ArrowDown", () => this.next(), {
      ignoreRepeat: false
    }).on("ArrowUp", () => this.prev(), {
      ignoreRepeat: false
    }).on("Home", () => this.first()).on("End", () => this.last()).on("Enter", () => this.trigger()).on("Escape", () => this.closeAll()).on(this._expandKey, () => this.expand()).on(this._collapseKey, () => this.collapse()).on(this.dynamicSpaceKey, () => this.trigger()).on(this.typeaheadRegexp, (e) => this.listBehavior.search(e.key));
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
    this.listBehavior = new List(__spreadProps(__spreadValues({}, inputs), {
      value: signal2([])
    }));
  }
  validate() {
    const violations = [];
    const values = this.inputs.items().map((i) => i.value()).filter((val) => val !== void 0);
    const duplicates = values.filter((val, idx) => values.indexOf(val) !== idx);
    if (duplicates.length > 0) {
      violations.push(`Duplicate value '${duplicates[0]}' detected inside ngMenu.`);
    }
    return violations;
  }
  setDefaultState() {
    if (!this.inputs.parent()) {
      const firstFocusable = this.listBehavior.navigationBehavior.peekFirst();
      if (firstFocusable) {
        this.listBehavior.goto(firstFocusable, {
          focusElement: false
        });
      }
    }
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted() || this.hasBeenHovered()) return;
    if (this.inputs.items().length > 0) {
      this.setDefaultState();
    }
  }
  onKeydown(event) {
    this.hasBeenInteracted.set(true);
    this.keydownManager().handle(event);
  }
  onMouseOver(event) {
    if (!this.visible()) {
      return;
    }
    this.hasBeenHovered.set(true);
    const item = this.inputs.items().find((i) => i.element()?.contains(_getEventTarget(event)));
    if (!item) {
      return;
    }
    const parent = this.inputs.parent();
    const activeItem = this.inputs.activeItem();
    if (parent instanceof MenuItemPattern) {
      const grandparent = parent.inputs.parent();
      if (grandparent instanceof _MenuPattern) {
        grandparent._clearTimeouts();
        grandparent.listBehavior.goto(parent, {
          focusElement: false
        });
      }
    }
    if (activeItem && activeItem !== item) {
      this._closeItem(activeItem);
    }
    if (item.expanded()) {
      this._clearCloseTimeout();
    }
    this._openItem(item);
    this.listBehavior.goto(item, {
      focusElement: this.shouldFocus()
    });
  }
  _closeItem(item) {
    this._clearOpenTimeout();
    if (!this._closeTimeout) {
      this._closeTimeout = setTimeout(() => {
        item.close();
        this._closeTimeout = void 0;
      }, this.inputs.expansionDelay());
    }
  }
  _openItem(item) {
    this._clearOpenTimeout();
    this._openTimeout = setTimeout(() => {
      item.open();
      this._openTimeout = void 0;
    }, this.inputs.expansionDelay());
  }
  onMouseOut(event) {
    this._clearOpenTimeout();
    if (this.isFocused()) {
      return;
    }
    const root = this.root();
    const parent = this.inputs.parent();
    const relatedTarget = event.relatedTarget;
    if (!root || !parent || parent instanceof MenuTriggerPattern) {
      return;
    }
    const grandparent = parent.inputs.parent();
    if (!grandparent || grandparent instanceof MenuBarPattern) {
      return;
    }
    if (!grandparent.inputs.element()?.contains(relatedTarget)) {
      parent.close();
    }
  }
  onClick(event) {
    const relatedTarget = _getEventTarget(event);
    const item = this.inputs.items().find((i) => i.element()?.contains(relatedTarget));
    if (item) {
      item.open();
      this.listBehavior.goto(item);
      this.submit(item);
    }
  }
  onFocusIn(event) {
    this.isFocused.set(true);
    this.hasBeenInteracted.set(true);
    const item = event && _getMenuItem(event, this.inputs.items());
    const prevItem = this.inputs.activeItem();
    this.listBehavior.sync(item);
    if (prevItem && prevItem !== this.inputs.activeItem()) {
      prevItem.close();
    }
  }
  onFocusOut(event) {
    const parent = this.inputs.parent();
    const parentEl = parent?.inputs.element();
    const relatedTarget = event.relatedTarget;
    if (!relatedTarget) {
      this.isFocused.set(false);
      this.inputs.parent()?.close({
        refocus: true
      });
    }
    if (parent instanceof MenuItemPattern) {
      const grandparent = parent.inputs.parent();
      const siblings = grandparent?.inputs.items().filter((i) => i !== parent);
      const item = siblings?.find((i) => i.element()?.contains(relatedTarget));
      if (item) {
        return;
      }
    }
    if (this.visible() && !parentEl?.contains(relatedTarget) && !this.inputs.element()?.contains(relatedTarget)) {
      this.isFocused.set(false);
      this.inputs.parent()?.close();
    }
  }
  prev() {
    this.inputs.activeItem()?.close();
    this.listBehavior.prev();
  }
  next() {
    this.inputs.activeItem()?.close();
    this.listBehavior.next();
  }
  first() {
    this.inputs.activeItem()?.close();
    this.listBehavior.first();
  }
  last() {
    this.inputs.activeItem()?.close();
    this.listBehavior.last();
  }
  trigger() {
    this.inputs.activeItem()?.hasPopup() ? this.inputs.activeItem()?.open({
      first: true
    }) : this.submit();
  }
  submit(item = this.inputs.activeItem()) {
    if (!item || item.disabled() || item.submenu()) {
      return;
    }
    const root = this.root();
    if (root instanceof MenuTriggerPattern) {
      root.close({
        refocus: true
      });
      root?.inputs.menu()?.inputs.itemSelected?.(item.value());
    } else if (root instanceof MenuBarPattern) {
      root.close();
      root?.inputs.itemSelected?.(item.value());
    } else if (root instanceof _MenuPattern) {
      root.inputs.activeItem()?.close({
        refocus: true
      });
      root?.inputs.itemSelected?.(item.value());
    }
  }
  collapse() {
    const root = this.root();
    const parent = this.inputs.parent();
    if (parent instanceof MenuItemPattern && !(parent.inputs.parent() instanceof MenuBarPattern)) {
      parent.close({
        refocus: true
      });
    } else if (root instanceof MenuBarPattern) {
      root.prev();
    }
  }
  expand() {
    const root = this.root();
    const activeItem = this.inputs.activeItem();
    if (activeItem?.submenu()) {
      activeItem.open({
        first: true
      });
    } else if (root instanceof MenuBarPattern) {
      root.next();
    }
  }
  close() {
    this.inputs.parent()?.close();
  }
  closeAll() {
    const root = this.root();
    if (root instanceof MenuTriggerPattern) {
      root.close({
        refocus: true
      });
    }
    if (root instanceof MenuBarPattern) {
      root.close();
    }
    if (root instanceof _MenuPattern) {
      root.inputs.activeItem()?.close({
        refocus: true
      });
    }
  }
  _clearTimeouts() {
    this._clearOpenTimeout();
    this._clearCloseTimeout();
  }
  _clearOpenTimeout() {
    if (this._openTimeout) {
      clearTimeout(this._openTimeout);
      this._openTimeout = void 0;
    }
  }
  _clearCloseTimeout() {
    if (this._closeTimeout) {
      clearTimeout(this._closeTimeout);
      this._closeTimeout = void 0;
    }
  }
};
var MenuBarPattern = class {
  inputs;
  listBehavior;
  tabIndex = () => this.listBehavior.tabIndex();
  _nextKey = computed2(() => {
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  _previousKey = computed2(() => {
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  dynamicSpaceKey = computed2(() => this.listBehavior.isTyping() ? "" : " ");
  typeaheadRegexp = /^.$/;
  isFocused = signal2(false);
  hasBeenInteracted = signal2(false);
  disabled = () => this.inputs.disabled();
  keydownManager = computed2(() => {
    return new KeyboardEventManager().on(this._nextKey, () => this.next(), {
      ignoreRepeat: false
    }).on(this._previousKey, () => this.prev(), {
      ignoreRepeat: false
    }).on("End", () => this.listBehavior.last()).on("Home", () => this.listBehavior.first()).on("Enter", () => this.inputs.activeItem()?.open({
      first: true
    })).on("ArrowUp", () => this.inputs.activeItem()?.open({
      last: true
    })).on("ArrowDown", () => this.inputs.activeItem()?.open({
      first: true
    })).on(this.dynamicSpaceKey, () => this.inputs.activeItem()?.open({
      first: true
    })).on(this.typeaheadRegexp, (e) => this.listBehavior.search(e.key));
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.listBehavior = new List(inputs);
  }
  setDefaultState() {
    const firstFocusable = this.listBehavior.navigationBehavior.peekFirst();
    if (firstFocusable) {
      this.inputs.activeItem.set(firstFocusable);
    }
  }
  setDefaultStateEffect() {
    if (this.hasBeenInteracted()) return;
    if (this.inputs.items().length > 0) {
      this.setDefaultState();
    }
  }
  onKeydown(event) {
    this.hasBeenInteracted.set(true);
    this.keydownManager().handle(event);
  }
  onClick(event) {
    const item = this.inputs.items().find((i) => i.element()?.contains(_getEventTarget(event)));
    if (!item) {
      return;
    }
    this.goto(item);
    item.expanded() ? item.close() : item.open();
  }
  onMouseOver(event) {
    const item = this.inputs.items().find((i) => i.element()?.contains(_getEventTarget(event)));
    if (item) {
      this.goto(item, {
        focusElement: this.isFocused()
      });
    }
  }
  onFocusIn(event) {
    this.isFocused.set(true);
    this.hasBeenInteracted.set(true);
    const item = event && _getMenuItem(event, this.inputs.items());
    const prevItem = this.inputs.activeItem();
    this.listBehavior.sync(item);
    if (prevItem?.expanded() && prevItem !== this.inputs.activeItem()) {
      prevItem.close();
    }
  }
  onFocusOut(event) {
    const relatedTarget = event.relatedTarget;
    if (!this.inputs.element()?.contains(relatedTarget)) {
      this.isFocused.set(false);
      this.close();
    }
  }
  goto(item, opts) {
    const prevItem = this.inputs.activeItem();
    this.listBehavior.goto(item, opts);
    if (prevItem?.expanded()) {
      prevItem?.close();
      this.inputs.activeItem()?.open();
    }
    if (item === prevItem) {
      if (item.expanded() && item.submenu()?.inputs.activeItem()) {
        item.submenu()?.inputs.activeItem()?.close();
        item.submenu()?.listBehavior.unfocus();
      }
    }
  }
  next() {
    const prevItem = this.inputs.activeItem();
    this.listBehavior.next();
    if (prevItem?.expanded()) {
      prevItem?.close();
      this.inputs.activeItem()?.open({
        first: true
      });
    }
  }
  prev() {
    const prevItem = this.inputs.activeItem();
    this.listBehavior.prev();
    if (prevItem?.expanded()) {
      prevItem?.close();
      this.inputs.activeItem()?.open({
        first: true
      });
    }
  }
  close() {
    this.inputs.activeItem()?.close({
      refocus: this.isFocused()
    });
  }
};
var MenuTriggerPattern = class {
  inputs;
  expanded = signal2(false);
  hasBeenInteracted = signal2(false);
  pendingFocus = signal2(void 0);
  role = () => "button";
  hasPopup = () => true;
  menu;
  tabIndex = computed2(() => this.expanded() && this.menu()?.inputs.activeItem() ? -1 : 0);
  disabled = () => this.inputs.disabled();
  keydownManager = computed2(() => {
    return new KeyboardEventManager().on(" ", () => this.open({
      first: true
    })).on("Enter", () => this.open({
      first: true
    })).on("ArrowDown", () => this.open({
      first: true
    })).on("ArrowUp", () => this.open({
      last: true
    })).on("Escape", (event) => {
      if (this.expanded()) {
        event.preventDefault();
        this.close({
          refocus: true
        });
      }
    }, {
      preventDefault: false
    });
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.menu = this.inputs.menu;
  }
  pendingFocusEffect() {
    const menu = this.inputs.menu();
    const intent = this.pendingFocus();
    const items = menu?.items();
    if (menu && intent && items?.length) {
      if (intent === "first") {
        menu.first();
      } else if (intent === "last") {
        menu.last();
      }
      this.pendingFocus.set(void 0);
    }
  }
  onKeydown(event) {
    if (!this.inputs.disabled()) {
      this.hasBeenInteracted.set(true);
      this.keydownManager().handle(event);
    }
  }
  onClick() {
    if (!this.inputs.disabled()) {
      this.expanded() ? this.close() : this.open({
        first: true
      });
    }
  }
  onFocusIn() {
    this.hasBeenInteracted.set(true);
  }
  onFocusOut(event) {
    const element = this.inputs.element();
    const relatedTarget = event.relatedTarget;
    if (this.expanded() && !element?.contains(relatedTarget) && !this.inputs.menu()?.inputs.element()?.contains(relatedTarget)) {
      this.close();
    }
  }
  open(opts) {
    this.expanded.set(true);
    if (opts?.first) {
      this.pendingFocus.set("first");
    } else if (opts?.last) {
      this.pendingFocus.set("last");
    }
  }
  close(opts = {}) {
    this.expanded.set(false);
    this.pendingFocus.set(void 0);
    this.menu()?.listBehavior.unfocus();
    if (opts.refocus) {
      this.inputs.element()?.focus();
    }
    let menuitems = this.inputs.menu()?.inputs.items() ?? [];
    while (menuitems.length) {
      const menuitem = menuitems.pop();
      menuitem?._expanded.set(false);
      menuitem?.inputs.parent()?.listBehavior.unfocus();
      menuitems = menuitems.concat(menuitem?.submenu()?.inputs.items() ?? []);
    }
  }
};
var MenuItemPattern = class {
  inputs;
  value;
  id;
  disabled = () => this.inputs.parent()?.disabled() || this.inputs.disabled();
  searchTerm;
  element;
  active = computed2(() => this.inputs.parent()?.inputs.activeItem() === this);
  hasBeenInteracted = signal2(false);
  tabIndex = computed2(() => {
    if (this.submenu() && this.submenu()?.inputs.activeItem()) {
      return -1;
    }
    return this.inputs.parent()?.listBehavior.getItemTabindex(this) ?? -1;
  });
  index = computed2(() => this.inputs.parent()?.inputs.items().indexOf(this) ?? -1);
  expanded = computed2(() => this.submenu() ? this._expanded() : null);
  _expanded = signal2(false);
  controls = signal2(void 0);
  role = () => this.inputs.role();
  hasPopup = computed2(() => !!this.submenu());
  submenu;
  selectable;
  pendingFocus = signal2(null);
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
    this.value = inputs.value ?? signal2(void 0);
    this.element = inputs.element;
    this.submenu = this.inputs.submenu;
    this.searchTerm = inputs.searchTerm;
    this.selectable = computed2(() => !this.submenu());
  }
  pendingFocusEffect() {
    const submenu = this.submenu();
    const intent = this.pendingFocus();
    const items = submenu?.items();
    if (submenu && intent && items?.length) {
      if (intent === "first") {
        submenu.first();
      } else if (intent === "last") {
        submenu.last();
      }
      this.pendingFocus.set(null);
    }
  }
  open(opts) {
    if (this.disabled()) {
      return;
    }
    this._expanded.set(true);
    const submenu = this.submenu();
    const items = submenu?.items();
    if (submenu && items?.length) {
      if (opts?.first) {
        submenu.first();
      } else if (opts?.last) {
        submenu.last();
      }
    } else if (opts?.first) {
      this.pendingFocus.set("first");
    } else if (opts?.last) {
      this.pendingFocus.set("last");
    }
  }
  close(opts = {}) {
    this._expanded.set(false);
    this.pendingFocus.set(null);
    if (opts.refocus) {
      this.inputs.parent()?.listBehavior.goto(this);
    }
    let menuitems = this.inputs.submenu()?.inputs.items() ?? [];
    while (menuitems.length) {
      const menuitem = menuitems.pop();
      menuitem?._expanded.set(false);
      menuitem?.inputs.parent()?.listBehavior.unfocus();
      menuitems = menuitems.concat(menuitem?.submenu()?.inputs.items() ?? []);
      const parent = menuitem?.inputs.parent();
      if (parent instanceof MenuPattern) {
        parent._clearTimeouts();
      }
    }
  }
  onFocusIn() {
    this.hasBeenInteracted.set(true);
  }
};
function _getMenuItem(event, items) {
  const target = _getEventTarget(event);
  if (!(target instanceof Element)) {
    return void 0;
  }
  const element = target.closest('[role^="menuitem"]');
  return element ? items.find((i) => i.element() === element) : void 0;
}

// node_modules/@angular/aria/fesm2022/menu.mjs
var MenuTrigger = class _MenuTrigger {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  textDirection = inject(Directionality).valueSignal;
  menu = input(void 0, ...ngDevMode ? [{
    debugName: "menu"
  }] : []);
  expanded = computed(() => this._pattern.expanded(), ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  hasPopup = computed(() => this._pattern.hasPopup(), ...ngDevMode ? [{
    debugName: "hasPopup"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  tabIndex = computed(() => this._pattern.tabIndex(), ...ngDevMode ? [{
    debugName: "tabIndex"
  }] : []);
  _pattern = new MenuTriggerPattern({
    textDirection: this.textDirection,
    element: computed(() => this._elementRef.nativeElement),
    menu: computed(() => this.menu()?._pattern),
    disabled: () => this.disabled()
  });
  constructor() {
    effect(() => this.menu()?.parent.set(this));
    effect(() => this._pattern.pendingFocusEffect());
    if (this.element.tagName === "BUTTON" && !this.element.hasAttribute("type")) {
      this.element.setAttribute("type", "button");
    }
  }
  open() {
    this._pattern.open({
      first: true
    });
  }
  close() {
    this._pattern.close();
  }
  static \u0275fac = function MenuTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MenuTrigger,
    selectors: [["", "ngMenuTrigger", ""]],
    hostVars: 6,
    hostBindings: function MenuTrigger_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function MenuTrigger_click_HostBindingHandler() {
          return ctx._pattern.onClick();
        })("keydown", function MenuTrigger_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("focusout", function MenuTrigger_focusout_HostBindingHandler($event) {
          return ctx._pattern.onFocusOut($event);
        })("focusin", function MenuTrigger_focusin_HostBindingHandler() {
          return ctx._pattern.onFocusIn();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx.tabIndex())("disabled", !ctx.softDisabled() && ctx._pattern.disabled() ? true : null)("aria-disabled", ctx._pattern.disabled())("aria-haspopup", ctx.hasPopup())("aria-expanded", ctx.expanded())("aria-controls", ctx._pattern.menu()?.id());
      }
    },
    inputs: {
      menu: [1, "menu"],
      disabled: [1, "disabled"],
      softDisabled: [1, "softDisabled"]
    },
    exportAs: ["ngMenuTrigger"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuTrigger, [{
    type: Directive,
    args: [{
      selector: "[ngMenuTrigger]",
      exportAs: "ngMenuTrigger",
      host: {
        "[attr.tabindex]": "tabIndex()",
        "[attr.disabled]": "!softDisabled() && _pattern.disabled() ? true : null",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-haspopup]": "hasPopup()",
        "[attr.aria-expanded]": "expanded()",
        "[attr.aria-controls]": "_pattern.menu()?.id()",
        "(click)": "_pattern.onClick()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(focusout)": "_pattern.onFocusOut($event)",
        "(focusin)": "_pattern.onFocusIn()"
      }
    }]
  }], () => [], {
    menu: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "menu",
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
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
        required: false
      }]
    }]
  });
})();
var MENU_COMPONENT = new InjectionToken("MENU_COMPONENT");
var MenuItem = class _MenuItem {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  id = input(inject(_IdGenerator).getId("ng-menu-item-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  value = input(void 0, ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  disabled = input(false, ...ngDevMode ? [{
    debugName: "disabled"
  }] : []);
  searchTerm = model("", ...ngDevMode ? [{
    debugName: "searchTerm"
  }] : []);
  role = input("menuitem", ...ngDevMode ? [{
    debugName: "role"
  }] : []);
  parent = inject(MENU_COMPONENT, {
    optional: true
  });
  submenu = input(void 0, ...ngDevMode ? [{
    debugName: "submenu"
  }] : []);
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  expanded = computed(() => this._pattern.expanded(), ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  hasPopup = computed(() => this._pattern.hasPopup(), ...ngDevMode ? [{
    debugName: "hasPopup"
  }] : []);
  _pattern = new MenuItemPattern({
    id: this.id,
    value: this.value,
    element: computed(() => this._elementRef.nativeElement),
    disabled: this.disabled,
    searchTerm: this.searchTerm,
    parent: computed(() => this.parent?._pattern),
    submenu: computed(() => this.submenu()?._pattern),
    role: this.role
  });
  constructor() {
    effect(() => this.submenu()?.parent.set(this));
    effect(() => this._pattern.pendingFocusEffect());
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          const violations = [];
          if (!this.parent) {
            violations.push("ngMenuItem must be placed inside an ngMenu or ngMenuBar container.");
          }
          reportViolations(violations, this.element);
        }
      });
    }
  }
  ngOnInit() {
    this.parent?._collection.register(this);
  }
  ngOnDestroy() {
    this.parent?._collection.unregister(this);
  }
  open() {
    this._pattern.open({
      first: true
    });
  }
  close() {
    this._pattern.close();
  }
  static \u0275fac = function MenuItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuItem)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MenuItem,
    selectors: [["", "ngMenuItem", ""]],
    hostVars: 7,
    hostBindings: function MenuItem_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("focusin", function MenuItem_focusin_HostBindingHandler() {
          return ctx._pattern.onFocusIn();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("role", ctx._pattern.role())("tabindex", ctx._pattern.tabIndex())("data-active", ctx.active())("aria-haspopup", ctx.hasPopup())("aria-expanded", ctx.expanded())("aria-disabled", ctx._pattern.disabled())("aria-controls", ctx._pattern.submenu()?.id());
      }
    },
    inputs: {
      id: [1, "id"],
      value: [1, "value"],
      disabled: [1, "disabled"],
      searchTerm: [1, "searchTerm"],
      role: [1, "role"],
      submenu: [1, "submenu"]
    },
    outputs: {
      searchTerm: "searchTermChange"
    },
    exportAs: ["ngMenuItem"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuItem, [{
    type: Directive,
    args: [{
      selector: "[ngMenuItem]",
      exportAs: "ngMenuItem",
      host: {
        "[attr.role]": "_pattern.role()",
        "(focusin)": "_pattern.onFocusIn()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.data-active]": "active()",
        "[attr.aria-haspopup]": "hasPopup()",
        "[attr.aria-expanded]": "expanded()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-controls]": "_pattern.submenu()?.id()"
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
    searchTerm: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "searchTerm",
        required: false
      }]
    }, {
      type: Output,
      args: ["searchTermChange"]
    }],
    role: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "role",
        required: false
      }]
    }],
    submenu: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "submenu",
        required: false
      }]
    }]
  });
})();
var MenuBar = class _MenuBar {
  _collection = new SortedCollection();
  _items = () => this._collection.orderedItems().filter((i) => i.parent === this);
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  textDirection = inject(Directionality).valueSignal;
  value = model([], ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  wrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  typeaheadDelay = input(500, ...ngDevMode ? [{
    debugName: "typeaheadDelay"
  }] : []);
  _pattern;
  _itemPatterns = computed(() => this._items().map((i) => i._pattern), ...ngDevMode ? [{
    debugName: "_itemPatterns"
  }] : []);
  itemSelected = output();
  constructor() {
    this._pattern = new MenuBarPattern(__spreadProps(__spreadValues({}, this), {
      items: this._itemPatterns,
      multi: () => false,
      focusMode: () => "roving",
      orientation: () => "horizontal",
      selectionMode: () => "explicit",
      itemSelected: (value) => this.itemSelected.emit(value),
      activeItem: signal(void 0),
      element: computed(() => this._elementRef.nativeElement)
    }));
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
  close() {
    this._pattern.close();
  }
  static \u0275fac = function MenuBar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuBar)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MenuBar,
    selectors: [["", "ngMenuBar", ""]],
    hostAttrs: ["role", "menubar"],
    hostVars: 3,
    hostBindings: function MenuBar_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function MenuBar_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("mouseover", function MenuBar_mouseover_HostBindingHandler($event) {
          return ctx._pattern.onMouseOver($event);
        })("click", function MenuBar_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("focusin", function MenuBar_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        })("focusout", function MenuBar_focusout_HostBindingHandler($event) {
          return ctx._pattern.onFocusOut($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("disabled", !ctx.softDisabled() && ctx._pattern.disabled() ? true : null)("aria-disabled", ctx._pattern.disabled())("tabindex", ctx._pattern.tabIndex());
      }
    },
    inputs: {
      disabled: [1, "disabled"],
      softDisabled: [1, "softDisabled"],
      value: [1, "value"],
      wrap: [1, "wrap"],
      typeaheadDelay: [1, "typeaheadDelay"]
    },
    outputs: {
      value: "valueChange",
      itemSelected: "itemSelected"
    },
    exportAs: ["ngMenuBar"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MENU_COMPONENT,
      useExisting: _MenuBar
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuBar, [{
    type: Directive,
    args: [{
      selector: "[ngMenuBar]",
      exportAs: "ngMenuBar",
      host: {
        "role": "menubar",
        "[attr.disabled]": "!softDisabled() && _pattern.disabled() ? true : null",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(mouseover)": "_pattern.onMouseOver($event)",
        "(click)": "_pattern.onClick($event)",
        "(focusin)": "_pattern.onFocusIn($event)",
        "(focusout)": "_pattern.onFocusOut($event)"
      },
      providers: [{
        provide: MENU_COMPONENT,
        useExisting: MenuBar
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
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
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
    wrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "wrap",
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
    itemSelected: [{
      type: Output,
      args: ["itemSelected"]
    }]
  });
})();
var Menu = class _Menu {
  _deferredContentAware = inject(DeferredContentAware, {
    optional: true
  });
  _collection = new SortedCollection();
  _items = computed(() => this._collection.orderedItems().filter((i) => i.parent === this), ...ngDevMode ? [{
    debugName: "_items"
  }] : []);
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  textDirection = inject(Directionality).valueSignal;
  id = input(inject(_IdGenerator).getId("ng-menu-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  wrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  typeaheadDelay = input(500, ...ngDevMode ? [{
    debugName: "typeaheadDelay"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  parent = signal(void 0, ...ngDevMode ? [{
    debugName: "parent"
  }] : []);
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern;
  _itemPatterns = computed(() => {
    this._pattern.visible();
    return this._items().map((i) => i._pattern);
  }, ...ngDevMode ? [{
    debugName: "_itemPatterns"
  }] : []);
  visible = computed(() => this._pattern.visible(), ...ngDevMode ? [{
    debugName: "visible"
  }] : []);
  tabIndex = computed(() => this._pattern.tabIndex(), ...ngDevMode ? [{
    debugName: "tabIndex"
  }] : []);
  itemSelected = output();
  expansionDelay = input(100, ...ngDevMode ? [{
    debugName: "expansionDelay"
  }] : []);
  constructor() {
    this._pattern = new MenuPattern(__spreadProps(__spreadValues({}, this), {
      parent: computed(() => this.parent()?._pattern),
      items: this._itemPatterns,
      multi: () => false,
      focusMode: () => "roving",
      orientation: () => "vertical",
      selectionMode: () => "explicit",
      activeItem: signal(void 0),
      element: computed(() => this._elementRef.nativeElement),
      itemSelected: (value) => this.itemSelected.emit(value)
    }));
    afterRenderEffect({
      write: () => {
        const parent = this.parent();
        if (parent instanceof MenuItem && parent.parent instanceof MenuBar) {
          this._deferredContentAware?.contentVisible.set(true);
        } else {
          this._deferredContentAware?.contentVisible.set(this._pattern.visible());
        }
      }
    });
    afterRenderEffect({
      write: () => {
        if (this.visible()) {
          const activeItem = untracked(() => this._pattern.inputs.activeItem());
          this._pattern.listBehavior.goto(activeItem);
        }
      }
    });
    afterRenderEffect({
      write: () => this._pattern.setDefaultStateEffect()
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      afterRenderEffect({
        read: () => {
          reportViolations(this._pattern.validate(), this.element);
        }
      });
    }
    afterNextRender(() => {
      this._collection.startObserving(this.element);
    });
  }
  ngOnDestroy() {
    this._collection.stopObserving();
  }
  close() {
    this._pattern.close();
  }
  static \u0275fac = function Menu_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Menu)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Menu,
    selectors: [["", "ngMenu", ""]],
    hostAttrs: ["role", "menu"],
    hostVars: 4,
    hostBindings: function Menu_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Menu_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("mouseover", function Menu_mouseover_HostBindingHandler($event) {
          return ctx._pattern.onMouseOver($event);
        })("mouseout", function Menu_mouseout_HostBindingHandler($event) {
          return ctx._pattern.onMouseOut($event);
        })("focusout", function Menu_focusout_HostBindingHandler($event) {
          return ctx._pattern.onFocusOut($event);
        })("focusin", function Menu_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocusIn($event);
        })("click", function Menu_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx._pattern.id())("aria-disabled", ctx._pattern.disabled())("tabindex", ctx.tabIndex())("data-visible", ctx.visible());
      }
    },
    inputs: {
      id: [1, "id"],
      wrap: [1, "wrap"],
      typeaheadDelay: [1, "typeaheadDelay"],
      disabled: [1, "disabled"],
      softDisabled: [1, "softDisabled"],
      expansionDelay: [1, "expansionDelay"]
    },
    outputs: {
      itemSelected: "itemSelected"
    },
    exportAs: ["ngMenu"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MENU_COMPONENT,
      useExisting: _Menu
    }]), \u0275\u0275HostDirectivesFeature([{
      directive: DeferredContentAware,
      inputs: ["preserveContent", "preserveContent"]
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Menu, [{
    type: Directive,
    args: [{
      selector: "[ngMenu]",
      exportAs: "ngMenu",
      host: {
        "role": "menu",
        "[attr.id]": "_pattern.id()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.tabindex]": "tabIndex()",
        "[attr.data-visible]": "visible()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(mouseover)": "_pattern.onMouseOver($event)",
        "(mouseout)": "_pattern.onMouseOut($event)",
        "(focusout)": "_pattern.onFocusOut($event)",
        "(focusin)": "_pattern.onFocusIn($event)",
        "(click)": "_pattern.onClick($event)"
      },
      hostDirectives: [{
        directive: DeferredContentAware,
        inputs: ["preserveContent"]
      }],
      providers: [{
        provide: MENU_COMPONENT,
        useExisting: Menu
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
    wrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "wrap",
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
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
        required: false
      }]
    }],
    itemSelected: [{
      type: Output,
      args: ["itemSelected"]
    }],
    expansionDelay: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expansionDelay",
        required: false
      }]
    }]
  });
})();
var MenuContent = class _MenuContent {
  static \u0275fac = function MenuContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MenuContent,
    selectors: [["ng-template", "ngMenuContent", ""]],
    exportAs: ["ngMenuContent"],
    features: [\u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngMenuContent]",
      exportAs: "ngMenuContent",
      hostDirectives: [DeferredContent]
    }]
  }], null, null);
})();

export {
  MenuTrigger,
  MenuItem,
  MenuBar,
  Menu,
  MenuContent
};
//# debugId=a8c6d08c-9093-5f56-a996-98e11a5860fe
//# sourceMappingURL=chunk-YEEEM7TD.js.map
