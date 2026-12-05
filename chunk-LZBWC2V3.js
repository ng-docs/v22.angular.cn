import {
  tabIndexTransform
} from "./chunk-LJFG5M5Y.js";
import {
  DeferredContent,
  DeferredContentAware
} from "./chunk-XEPVT4S5.js";
import {
  ClickEventManager
} from "./chunk-BGW5QBMJ.js";
import {
  KeyboardEventManager,
  Modifier
} from "./chunk-VPCJHXHL.js";
import {
  _IdGenerator,
  _getEventTarget
} from "./chunk-OQQAJVND.js";
import {
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  Output,
  Renderer2,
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
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵdefineDirective,
  ɵɵlistener
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/aria/fesm2022/combobox.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_combobox-chunk.mjs
init_core();
var ComboboxPattern = class {
  inputs;
  _focusoutTimeout;
  isExpanded = computed(() => this.inputs.alwaysExpanded() || this.inputs.expanded());
  value;
  element = () => this.inputs.element();
  disabled = () => this.inputs.disabled();
  readonly = () => this.inputs.readonly();
  softDisabled = () => this.inputs.softDisabled?.() ?? true;
  inlineSuggestion = () => this.inputs.inlineSuggestion();
  activeDescendant = computed(() => this.inputs.popup()?.activeDescendant());
  popupId = computed(() => this.inputs.popup()?.popupId());
  popupType = computed(() => this.inputs.popup()?.popupType());
  autocomplete = computed(() => {
    const popupType = this.popupType();
    const hasAutocompletePopup = !!this.inputs.popup() && popupType !== "dialog";
    const hasInlineSuggestion = !!this.inlineSuggestion();
    if (hasAutocompletePopup && hasInlineSuggestion) {
      return "both";
    }
    if (hasAutocompletePopup) {
      return "list";
    }
    if (hasInlineSuggestion) {
      return "inline";
    }
    return "none";
  });
  keyboardEventRelay = signal([]);
  isFocused = signal(false);
  isDeleting = signal(false);
  isEditable = computed(() => this.element().tagName.toLowerCase() === "input" || this.element().tagName.toLowerCase() === "textarea");
  ariaReadonly = computed(() => this.readonly() && !this.isEditable() ? "true" : null);
  nativeReadonly = computed(() => (this.readonly() || this.disabled()) && this.isEditable() ? "" : null);
  nativeDisabled = computed(() => this.disabled() && !this.softDisabled() ? "" : null);
  keydown = computed(() => {
    const manager = new KeyboardEventManager();
    if (!this.isExpanded()) {
      if (!this.readonly()) {
        manager.on("ArrowDown", () => this.inputs.expanded.set(true));
        if (!this.isEditable()) {
          manager.on("Enter", () => this.inputs.expanded.set(true));
          manager.on(" ", () => this.inputs.expanded.set(true));
        }
      }
      return manager;
    }
    manager.on("ArrowLeft", (e) => {
      this._relayKeydown(e);
    }, {
      preventDefault: this.popupType() !== "listbox",
      ignoreRepeat: false
    }).on("ArrowRight", (e) => {
      this._relayKeydown(e);
    }, {
      preventDefault: this.popupType() !== "listbox",
      ignoreRepeat: false
    }).on("ArrowUp", (e) => this._relayKeydown(e), {
      ignoreRepeat: false
    }).on("ArrowDown", (e) => this._relayKeydown(e), {
      ignoreRepeat: false
    }).on(Modifier.Shift, "ArrowUp", (e) => this._relayKeydown(e), {
      ignoreRepeat: false
    }).on(Modifier.Shift, "ArrowDown", (e) => this._relayKeydown(e), {
      ignoreRepeat: false
    }).on("Home", (e) => this._relayKeydown(e)).on("End", (e) => this._relayKeydown(e)).on("PageUp", (e) => this._relayKeydown(e)).on("PageDown", (e) => this._relayKeydown(e)).on("Escape", () => {
      if (!this.inputs.alwaysExpanded()) {
        this.inputs.expanded.set(false);
        this.keyboardEventRelay.set([]);
      }
    });
    if (!this.readonly()) {
      manager.on("Enter", (e) => this._relayKeydown(e));
    }
    if (!this.isEditable() && !this.readonly()) {
      manager.on([Modifier.Ctrl, Modifier.Meta], "A", (e) => this._relayKeydown(e)).on(Modifier.Shift, "Home", (e) => this._relayKeydown(e)).on(Modifier.Shift, "End", (e) => this._relayKeydown(e)).on(/^.$/, (e) => {
        this._relayKeydown(e);
      });
    }
    return manager;
  });
  click = computed(() => {
    const manager = new ClickEventManager();
    if (this.isEditable() || this.readonly()) return manager;
    manager.on(() => this.inputs.expanded.update((v) => !v));
    return manager;
  });
  constructor(inputs) {
    this.inputs = inputs;
    this.value = inputs.value;
  }
  _relayKeydown(event) {
    this.keyboardEventRelay.update((events) => [...events, event]);
  }
  onKeydown(event) {
    if (!this.inputs.disabled()) {
      this.keydown().handle(event);
    }
  }
  onClick(event) {
    if (!this.disabled()) {
      this.click().handle(event);
    }
  }
  onFocusin() {
    this.isFocused.set(true);
  }
  onFocusout() {
    this.isFocused.set(false);
    this.closePopupOnFocusout();
  }
  closePopupOnFocusout() {
    clearTimeout(this._focusoutTimeout);
    this._focusoutTimeout = setTimeout(() => {
      const comboboxFocused = this.isFocused();
      const popupFocused = !!this.inputs.popup()?.isFocused();
      if (!this.inputs.alwaysExpanded() && !comboboxFocused && !popupFocused) {
        this.inputs.expanded.set(false);
      }
    });
  }
  onInput(event) {
    const target = _getEventTarget(event);
    if (!(target instanceof HTMLInputElement) || this.disabled() || this.readonly()) return;
    this.inputs.expanded.set(true);
    this.value.set(target.value);
    this.isDeleting.set(event instanceof InputEvent && !!event.inputType.match(/^delete/));
  }
  highlightEffect() {
    const value = this.value();
    const inlineSuggestion = this.inlineSuggestion();
    const isDeleting = untracked(() => this.isDeleting());
    const isFocused = untracked(() => this.isFocused());
    const isExpanded = this.isExpanded();
    if (!inlineSuggestion || !isFocused || !isExpanded || isDeleting || this.readonly()) return;
    const inputEl = this.element();
    const isHighlightable = inlineSuggestion.toLowerCase().startsWith(value.toLowerCase());
    if (isHighlightable) {
      inputEl.value = value + inlineSuggestion.slice(value.length);
      inputEl.setSelectionRange(value.length, inlineSuggestion.length);
    }
  }
  keyboardEventRelayEffect() {
    const events = this.keyboardEventRelay();
    if (events.length === 0) return;
    this.isDeleting.set(false);
    if (!untracked(() => this.isExpanded())) {
      this.keyboardEventRelay.set([]);
      return;
    }
    const target = this.inputs.popup()?.controlTarget();
    if (!target) return;
    this.keyboardEventRelay.set([]);
    for (const event of events) {
      target.dispatchEvent(new KeyboardEvent(event.type, event));
    }
  }
  destroy() {
    clearTimeout(this._focusoutTimeout);
    this._focusoutTimeout = void 0;
  }
};
var ComboboxPopupPattern = class {
  inputs;
  popupType = () => this.inputs.popupType();
  controlTarget = () => this.inputs.controlTarget();
  activeDescendant = () => this.inputs.activeDescendant();
  popupId = () => this.inputs.popupId();
  combobox = () => this.inputs.combobox();
  isFocused = signal(false);
  constructor(inputs) {
    this.inputs = inputs;
  }
  onFocusin() {
    this.isFocused.set(true);
  }
  onFocusout(event) {
    const focusTarget = event.relatedTarget;
    if (this.controlTarget()?.contains(focusTarget)) return;
    this.isFocused.set(false);
    this.combobox()?.closePopupOnFocusout();
  }
};

// node_modules/@angular/aria/fesm2022/combobox.mjs
var Combobox = class _Combobox extends DeferredContentAware {
  _renderer = inject(Renderer2);
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _popup = signal(void 0, ...ngDevMode ? [{
    debugName: "_popup"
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
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  alwaysExpanded = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "alwaysExpanded"
  } : {}), {
    transform: booleanAttribute
  }));
  tabIndex = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "tabIndex"
  } : {}), {
    alias: "tabindex",
    transform: tabIndexTransform
  }));
  expanded = model(false, ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  value = model("", ...ngDevMode ? [{
    debugName: "value"
  }] : []);
  inlineSuggestion = input(void 0, ...ngDevMode ? [{
    debugName: "inlineSuggestion"
  }] : []);
  _pattern = new ComboboxPattern(__spreadProps(__spreadValues({}, this), {
    readonly: () => this.readonly(),
    element: () => this.element,
    expandable: () => true,
    popup: computed(() => this._popup()?._pattern)
  }));
  constructor() {
    super();
    afterRenderEffect(() => this._pattern.keyboardEventRelayEffect());
    afterRenderEffect(() => this.contentVisible.set(this._pattern.isExpanded()));
    if (this._pattern.isEditable()) {
      afterRenderEffect(() => this._renderer.setProperty(this.element, "value", this.value()));
      afterRenderEffect(() => this._pattern.highlightEffect());
    }
  }
  ngOnInit() {
    if (this.alwaysExpanded()) {
      this.expanded.set(true);
    }
  }
  ngOnDestroy() {
    this._pattern.destroy();
  }
  _registerPopup(popup) {
    this._popup.set(popup);
  }
  _unregisterPopup() {
    this._popup.set(void 0);
  }
  static \u0275fac = function Combobox_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Combobox)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Combobox,
    selectors: [["", "ngCombobox", ""]],
    hostAttrs: ["role", "combobox"],
    hostVars: 10,
    hostBindings: function Combobox_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Combobox_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("focusin", function Combobox_focusin_HostBindingHandler() {
          return ctx._pattern.onFocusin();
        })("focusout", function Combobox_focusout_HostBindingHandler() {
          return ctx._pattern.onFocusout();
        })("click", function Combobox_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("input", function Combobox_input_HostBindingHandler($event) {
          return ctx._pattern.onInput($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-autocomplete", ctx._pattern.autocomplete())("aria-disabled", ctx._pattern.disabled())("aria-readonly", ctx._pattern.ariaReadonly())("aria-expanded", ctx._pattern.isExpanded())("aria-activedescendant", ctx._pattern.activeDescendant())("aria-controls", ctx._pattern.popupId())("aria-haspopup", ctx._pattern.popupType())("tabindex", ctx.disabled() && !ctx.softDisabled() ? -1 : ctx.tabIndex() !== void 0 ? ctx.tabIndex() : 0)("disabled", ctx._pattern.nativeDisabled())("readonly", ctx._pattern.nativeReadonly());
      }
    },
    inputs: {
      disabled: [1, "disabled"],
      readonly: [1, "readonly"],
      softDisabled: [1, "softDisabled"],
      alwaysExpanded: [1, "alwaysExpanded"],
      tabIndex: [1, "tabindex", "tabIndex"],
      expanded: [1, "expanded"],
      value: [1, "value"],
      inlineSuggestion: [1, "inlineSuggestion"]
    },
    outputs: {
      expanded: "expandedChange",
      value: "valueChange"
    },
    exportAs: ["ngCombobox"],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Combobox, [{
    type: Directive,
    args: [{
      selector: "[ngCombobox]",
      exportAs: "ngCombobox",
      host: {
        "role": "combobox",
        "[attr.aria-autocomplete]": "_pattern.autocomplete()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-readonly]": "_pattern.ariaReadonly()",
        "[attr.aria-expanded]": "_pattern.isExpanded()",
        "[attr.aria-activedescendant]": "_pattern.activeDescendant()",
        "[attr.aria-controls]": "_pattern.popupId()",
        "[attr.aria-haspopup]": "_pattern.popupType()",
        "[attr.tabindex]": "disabled() && !softDisabled() ? -1 : (tabIndex() !== undefined ? tabIndex() : 0)",
        "[attr.disabled]": "_pattern.nativeDisabled()",
        "[attr.readonly]": "_pattern.nativeReadonly()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(focusin)": "_pattern.onFocusin()",
        "(focusout)": "_pattern.onFocusout()",
        "(click)": "_pattern.onClick($event)",
        "(input)": "_pattern.onInput($event)"
      }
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
    readonly: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "readonly",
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
    alwaysExpanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "alwaysExpanded",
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
    inlineSuggestion: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "inlineSuggestion",
        required: false
      }]
    }]
  });
})();
var COMBOBOX_POPUP = new InjectionToken("COMBOBOX_POPUP");
var ComboboxPopup = class _ComboboxPopup {
  _deferredContent = inject(DeferredContent);
  _registeredCombobox;
  combobox = input.required(...ngDevMode ? [{
    debugName: "combobox"
  }] : []);
  _widget = signal(void 0, ...ngDevMode ? [{
    debugName: "_widget"
  }] : []);
  controlTarget = computed(() => this._widget()?.element, ...ngDevMode ? [{
    debugName: "controlTarget"
  }] : []);
  popupId = computed(() => this._widget()?.popupId(), ...ngDevMode ? [{
    debugName: "popupId"
  }] : []);
  activeDescendant = computed(() => this._widget()?.activeDescendant(), ...ngDevMode ? [{
    debugName: "activeDescendant"
  }] : []);
  popupType = input("listbox", ...ngDevMode ? [{
    debugName: "popupType"
  }] : []);
  _pattern = new ComboboxPopupPattern(__spreadProps(__spreadValues({}, this), {
    combobox: computed(() => this.combobox()._pattern)
  }));
  ngOnInit() {
    this._registeredCombobox = this.combobox();
    this._registeredCombobox._registerPopup(this);
    this._deferredContent.deferredContentAware.set(this._registeredCombobox);
  }
  ngOnDestroy() {
    this._registeredCombobox?._unregisterPopup();
  }
  _registerWidget(widget) {
    this._widget.set(widget);
  }
  _unregisterWidget() {
    this._widget.set(void 0);
  }
  static \u0275fac = function ComboboxPopup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ComboboxPopup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ComboboxPopup,
    selectors: [["ng-template", "ngComboboxPopup", ""]],
    inputs: {
      combobox: [1, "combobox"],
      popupType: [1, "popupType"]
    },
    exportAs: ["ngComboboxPopup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: COMBOBOX_POPUP,
      useExisting: _ComboboxPopup
    }]), \u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComboboxPopup, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngComboboxPopup]",
      exportAs: "ngComboboxPopup",
      hostDirectives: [DeferredContent],
      providers: [{
        provide: COMBOBOX_POPUP,
        useExisting: ComboboxPopup
      }]
    }]
  }], null, {
    combobox: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "combobox",
        required: true
      }]
    }],
    popupType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "popupType",
        required: false
      }]
    }]
  });
})();
var ComboboxWidget = class _ComboboxWidget {
  _elementRef = inject(ElementRef);
  _popup = inject(COMBOBOX_POPUP);
  _idGenerator = inject(_IdGenerator);
  element = this._elementRef.nativeElement;
  popupId = signal(void 0, ...ngDevMode ? [{
    debugName: "popupId"
  }] : []);
  activeDescendant = input(void 0, ...ngDevMode ? [{
    debugName: "activeDescendant"
  }] : []);
  _observer;
  constructor() {
    const el = this.element;
    this._observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.attributeName === "id") {
          this.popupId.set(el.id);
        }
      }
    });
    this._observer.observe(el, {
      attributes: true,
      attributeFilter: ["id"]
    });
    afterNextRender(() => {
      if (!el.id) {
        el.id = this._idGenerator.getId("ng-combobox-widget-", true);
      }
      this.popupId.set(el.id);
    });
  }
  ngOnInit() {
    this.popupId.set(this.element.id);
    this._popup._registerWidget(this);
  }
  ngOnDestroy() {
    this._observer?.disconnect();
    this._popup._unregisterWidget();
  }
  onFocusin() {
    this._popup._pattern.onFocusin();
  }
  onFocusout(event) {
    this._popup._pattern.onFocusout(event);
  }
  static \u0275fac = function ComboboxWidget_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ComboboxWidget)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ComboboxWidget,
    selectors: [["", "ngComboboxWidget", ""]],
    hostBindings: function ComboboxWidget_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("focusin", function ComboboxWidget_focusin_HostBindingHandler() {
          return ctx.onFocusin();
        })("focusout", function ComboboxWidget_focusout_HostBindingHandler($event) {
          return ctx.onFocusout($event);
        });
      }
    },
    inputs: {
      activeDescendant: [1, "activeDescendant"]
    },
    exportAs: ["ngComboboxWidget"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComboboxWidget, [{
    type: Directive,
    args: [{
      selector: "[ngComboboxWidget]",
      exportAs: "ngComboboxWidget",
      host: {
        "(focusin)": "onFocusin()",
        "(focusout)": "onFocusout($event)"
      }
    }]
  }], () => [], {
    activeDescendant: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "activeDescendant",
        required: false
      }]
    }]
  });
})();

export {
  Combobox,
  ComboboxPopup,
  ComboboxWidget
};
//# debugId=3e9d89fa-27c3-5916-aea9-e5ccdacc6c19
//# sourceMappingURL=chunk-LZBWC2V3.js.map
