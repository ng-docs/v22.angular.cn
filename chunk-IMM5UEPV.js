import {
  toSignal
} from "./chunk-VFPBS7WX.js";
import {
  BasicFieldAdapter,
  FieldNode,
  FieldNodeState,
  FieldNodeStructure,
  calculateValidationSelfStatus,
  extractNestedReactiveErrors,
  form,
  getInjectorFromOptions,
  normalizeFormArgs
} from "./chunk-4N6MRBFQ.js";
import {
  AbstractControl,
  Validators
} from "./chunk-3AATPJ6B.js";
import {
  ReplaySubject,
  RuntimeError,
  computed,
  init_core,
  init_esm,
  init_operators,
  linkedSignal,
  map,
  runInInjectionContext,
  signal,
  takeUntil,
  untracked2 as untracked
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// node_modules/@angular/forms/fesm2022/signals-compat.mjs
init_core();
init_esm();
init_operators();
/**
 * @license Angular v0.0.0
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var CompatFieldNode = class extends FieldNode {
  options;
  control;
  requiredSignal;
  constructor(options) {
    super(options);
    this.options = options;
    this.control = this.options.control;
    this.requiredSignal = getControlStatusSignal(this.options, (c) => c.hasValidator(Validators.required));
  }
  get required() {
    return this.requiredSignal;
  }
};
function makeCreateDestroySubject() {
  let destroy$ = new ReplaySubject(1);
  return () => {
    destroy$.next();
    destroy$.complete();
    return destroy$ = new ReplaySubject(1);
  };
}
function extractControlPropToSignal(options, makeSignal) {
  const injector = getInjectorFromOptions(options);
  const createDestroySubject = makeCreateDestroySubject();
  const signalOfControlSignal = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "signalOfControlSignal"
  } : {}), {
    source: options.control,
    computation: (control) => {
      return untracked(() => {
        return runInInjectionContext(injector, () => makeSignal(control, createDestroySubject()));
      });
    }
  }));
  return computed(() => signalOfControlSignal()());
}
var getControlStatusSignal = (options, getValue) => {
  return extractControlPropToSignal(options, (c, destroy$) => toSignal(c.statusChanges.pipe(map(() => getValue(c)), takeUntil(destroy$)), {
    initialValue: getValue(c)
  }));
};
var getControlEventsSignal = (options, getValue) => {
  return extractControlPropToSignal(options, (c, destroy$) => toSignal(c.events.pipe(map(() => {
    return getValue(c);
  }), takeUntil(destroy$)), {
    initialValue: getValue(c)
  }));
};
var CompatNodeState = class extends FieldNodeState {
  compatNode;
  touched;
  dirty;
  disabled;
  control;
  constructor(compatNode, options) {
    super(compatNode);
    this.compatNode = compatNode;
    this.control = options.control;
    this.touched = getControlEventsSignal(options, (c) => c.touched);
    this.dirty = getControlEventsSignal(options, (c) => c.dirty);
    const controlDisabled = getControlStatusSignal(options, (c) => c.disabled);
    this.disabled = computed(() => {
      return controlDisabled() || this.disabledReasons().length > 0;
    }, ...ngDevMode ? [{
      debugName: "disabled"
    }] : []);
  }
  markAsDirty() {
    this.control().markAsDirty();
  }
  markAsTouched() {
    this.control().markAsTouched();
  }
  markAsPristine() {
    this.control().markAsPristine();
  }
  markAsUntouched() {
    this.control().markAsUntouched();
  }
};
function getParentFromOptions(options) {
  if (options.kind === "root") {
    return void 0;
  }
  return options.parent;
}
function getFieldManagerFromOptions(options) {
  if (options.kind === "root") {
    return options.fieldManager;
  }
  return options.parent.structure.root.structure.fieldManager;
}
function getControlValueSignal(options) {
  const value = extractControlPropToSignal(options, (control, destroy$) => {
    return toSignal(control.valueChanges.pipe(map(() => control.getRawValue()), takeUntil(destroy$)), {
      initialValue: control.getRawValue()
    });
  });
  value.set = (value2) => {
    options.control().setValue(value2);
  };
  value.update = (fn) => {
    value.set(fn(value()));
  };
  return value;
}
var CompatStructure = class extends FieldNodeStructure {
  value;
  keyInParent;
  root;
  pathKeys;
  children = signal([], ...ngDevMode ? [{
    debugName: "children"
  }] : []);
  childrenMap = computed(() => void 0, ...ngDevMode ? [{
    debugName: "childrenMap"
  }] : []);
  parent;
  fieldManager;
  isOrphaned;
  constructor(node, options) {
    super(options.logic, node, () => {
      throw new RuntimeError(1911, ngDevMode && `Compat nodes don't have children.`);
    });
    this.value = getControlValueSignal(options);
    this.parent = getParentFromOptions(options);
    this.root = this.parent?.structure.root ?? node;
    this.fieldManager = getFieldManagerFromOptions(options);
    const identityInParent = options.kind === "child" ? options.identityInParent : void 0;
    const initialKeyInParent = options.kind === "child" ? options.initialKeyInParent : void 0;
    const signals = this.createKeyOrOrphanSignals(options.kind, identityInParent, initialKeyInParent);
    this.keyInParent = signals.keyInParent;
    this.isOrphaned = signals.isOrphaned;
    this.pathKeys = computed(() => this.parent ? [...this.parent.structure.pathKeys(), this.keyInParent()] : [], ...ngDevMode ? [{
      debugName: "pathKeys"
    }] : []);
  }
  getChild() {
    return void 0;
  }
};
var EMPTY_ARRAY_SIGNAL = computed(() => [], ...ngDevMode ? [{
  debugName: "EMPTY_ARRAY_SIGNAL"
}] : []);
var CompatValidationState = class {
  node;
  syncValid;
  errors;
  pending;
  invalid;
  valid;
  parseErrors = computed(() => [], ...ngDevMode ? [{
    debugName: "parseErrors"
  }] : []);
  constructor(node, options) {
    this.node = node;
    this.syncValid = getControlStatusSignal(options, (c) => c.status === "VALID");
    this.errors = getControlStatusSignal(options, extractNestedReactiveErrors);
    this.pending = getControlStatusSignal(options, (c) => c.pending);
    this.valid = getControlStatusSignal(options, (c) => {
      return c.valid;
    });
    this.invalid = getControlStatusSignal(options, (c) => {
      return c.invalid;
    });
  }
  asyncErrors = EMPTY_ARRAY_SIGNAL;
  errorSummary = EMPTY_ARRAY_SIGNAL;
  rawSyncTreeErrors = EMPTY_ARRAY_SIGNAL;
  syncErrors = EMPTY_ARRAY_SIGNAL;
  rawAsyncErrors = EMPTY_ARRAY_SIGNAL;
  shouldSkipValidation = computed(() => this.node.hidden() || this.node.disabled() || this.node.readonly(), ...ngDevMode ? [{
    debugName: "shouldSkipValidation"
  }] : []);
  status = computed(() => {
    return calculateValidationSelfStatus(this);
  }, ...ngDevMode ? [{
    debugName: "status"
  }] : []);
};
var CompatFieldAdapter = class {
  basicAdapter = new BasicFieldAdapter();
  newRoot(fieldManager, value, pathNode, adapter) {
    if (value() instanceof AbstractControl) {
      return createCompatNode({
        kind: "root",
        fieldManager,
        value,
        pathNode,
        logic: pathNode.builder.build(),
        fieldAdapter: adapter
      });
    }
    return this.basicAdapter.newRoot(fieldManager, value, pathNode, adapter);
  }
  createNodeState(node, options) {
    if (!options.control) {
      return this.basicAdapter.createNodeState(node);
    }
    return new CompatNodeState(node, options);
  }
  createStructure(node, options) {
    if (!options.control) {
      return this.basicAdapter.createStructure(node, options);
    }
    return new CompatStructure(node, options);
  }
  createValidationState(node, options) {
    if (!options.control) {
      return this.basicAdapter.createValidationState(node);
    }
    return new CompatValidationState(node, options);
  }
  newChild(options) {
    const value = options.parent.value()[options.initialKeyInParent];
    if (value instanceof AbstractControl) {
      return createCompatNode(options);
    }
    return new FieldNode(options);
  }
};
function createCompatNode(options) {
  const control = options.kind === "root" ? options.value : computed(() => {
    return options.parent.value()[options.initialKeyInParent];
  });
  return new CompatFieldNode(__spreadProps(__spreadValues({}, options), {
    control
  }));
}
function compatForm(...args) {
  const [model, maybeSchema, maybeOptions] = normalizeFormArgs(args);
  const options = __spreadProps(__spreadValues({}, maybeOptions), {
    adapter: new CompatFieldAdapter()
  });
  const schema = maybeSchema || (() => {
  });
  return form(model, schema, options);
}

export {
  compatForm
};
//# debugId=3e61ac06-0e32-5666-b8f2-89e4fbd71cdb
//# sourceMappingURL=chunk-IMM5UEPV.js.map
