import {
  Directive,
  Input,
  Output,
  TemplateRef,
  ViewContainerRef,
  afterRenderEffect,
  init_core,
  inject,
  model,
  setClassMetadata,
  signal,
  ɵɵdefineDirective
} from "./chunk-AVAIUZLS.js";

// node_modules/@angular/aria/fesm2022/_deferred-content-chunk.mjs
init_core();
init_core();
var DeferredContentAware = class _DeferredContentAware {
  contentVisible = signal(false, ...ngDevMode ? [{
    debugName: "contentVisible"
  }] : []);
  preserveContent = model(false, ...ngDevMode ? [{
    debugName: "preserveContent"
  }] : []);
  static \u0275fac = function DeferredContentAware_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeferredContentAware)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _DeferredContentAware,
    inputs: {
      preserveContent: [1, "preserveContent"]
    },
    outputs: {
      preserveContent: "preserveContentChange"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeferredContentAware, [{
    type: Directive
  }], null, {
    preserveContent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "preserveContent",
        required: false
      }]
    }, {
      type: Output,
      args: ["preserveContentChange"]
    }]
  });
})();
var DeferredContent = class _DeferredContent {
  _deferredContentAware = inject(DeferredContentAware, {
    optional: true
  });
  _templateRef = inject(TemplateRef);
  _viewContainerRef = inject(ViewContainerRef);
  _currentViewRef = null;
  _isRendered = false;
  deferredContentAware = signal(this._deferredContentAware, ...ngDevMode ? [{
    debugName: "deferredContentAware"
  }] : []);
  constructor() {
    afterRenderEffect({
      write: () => {
        if (this.deferredContentAware()?.contentVisible()) {
          if (!this._isRendered) {
            this._destroyContent();
            this._currentViewRef = this._viewContainerRef.createEmbeddedView(this._templateRef);
            this._isRendered = true;
          }
        } else if (!this.deferredContentAware()?.preserveContent()) {
          this._destroyContent();
          this._isRendered = false;
        }
      }
    });
  }
  ngOnDestroy() {
    this._destroyContent();
  }
  _destroyContent() {
    const ref = this._currentViewRef;
    if (ref && !ref.destroyed) {
      ref.destroy();
      this._currentViewRef = null;
    }
  }
  static \u0275fac = function DeferredContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeferredContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _DeferredContent
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeferredContent, [{
    type: Directive
  }], () => [], null);
})();

export {
  DeferredContentAware,
  DeferredContent
};
//# debugId=a9d8dfde-ba41-5723-9851-0b1be8543b28
//# sourceMappingURL=chunk-XEPVT4S5.js.map
