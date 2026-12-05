import {
  NG_ASYNC_VALIDATORS,
  NG_VALIDATORS
} from "./chunk-3AATPJ6B.js";
import {
  Directive,
  Input,
  Service,
  catchError,
  delay,
  forwardRef,
  init_core,
  init_esm,
  inject,
  input,
  map,
  of,
  setClassMetadata,
  ɵɵProvidersFeature,
  ɵɵdefineDirective,
  ɵɵdefineService
} from "./chunk-AVAIUZLS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-XBTFA2XY.js";

// src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts
init_core();
init_core();
function forbiddenNameValidator(nameRe) {
  return (control) => {
    const forbidden = nameRe.test(control.value);
    return forbidden ? { forbiddenName: { value: control.value } } : null;
  };
}
var ForbiddenValidatorDirective = class _ForbiddenValidatorDirective {
  forbiddenName = input("", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "forbiddenName" } : (
    /* istanbul ignore next */
    {}
  )), { alias: "appForbiddenName" }));
  validate(control) {
    return this.forbiddenName() ? forbiddenNameValidator(new RegExp(this.forbiddenName(), "i"))(control) : null;
  }
  static \u0275fac = function ForbiddenValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForbiddenValidatorDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _ForbiddenValidatorDirective, selectors: [["", "appForbiddenName", ""]], inputs: { forbiddenName: [1, "appForbiddenName", "forbiddenName"] }, features: [\u0275\u0275ProvidersFeature([
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => _ForbiddenValidatorDirective),
      multi: true
    }
  ])] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForbiddenValidatorDirective, [{
    type: Directive,
    args: [{
      selector: "[appForbiddenName]",
      // #docregion directive-providers
      providers: [
        {
          provide: NG_VALIDATORS,
          useExisting: forwardRef(() => ForbiddenValidatorDirective),
          multi: true
        }
      ]
    }]
  }], null, { forbiddenName: [{ type: Input, args: [{ isSignal: true, alias: "appForbiddenName", required: false }] }] });
})();

// src/content/examples/form-validation/src/app/shared/unambiguous-role.directive.ts
init_core();
init_core();
var unambiguousRoleValidator = (control) => {
  const name = control.get("name");
  const role = control.get("role");
  return name && role && name.value === role.value ? { unambiguousRole: true } : null;
};
var UnambiguousRoleValidatorDirective = class _UnambiguousRoleValidatorDirective {
  validate(control) {
    return unambiguousRoleValidator(control);
  }
  static \u0275fac = function UnambiguousRoleValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UnambiguousRoleValidatorDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _UnambiguousRoleValidatorDirective, selectors: [["", "appUnambiguousRole", ""]], features: [\u0275\u0275ProvidersFeature([
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => _UnambiguousRoleValidatorDirective),
      multi: true
    }
  ])] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnambiguousRoleValidatorDirective, [{
    type: Directive,
    args: [{
      selector: "[appUnambiguousRole]",
      providers: [
        {
          provide: NG_VALIDATORS,
          useExisting: forwardRef(() => UnambiguousRoleValidatorDirective),
          multi: true
        }
      ]
    }]
  }], null, null);
})();

// src/content/examples/form-validation/src/app/shared/role.directive.ts
init_core();

// src/content/examples/form-validation/src/app/shared/actors.service.ts
init_core();
init_esm();
init_core();
var ROLES = ["Hamlet", "Ophelia", "Romeo", "Juliet"];
var ActorsService = class _ActorsService {
  isRoleTaken(role) {
    const isTaken = ROLES.includes(role);
    return of(isTaken).pipe(delay(400));
  }
  static \u0275fac = function ActorsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ActorsService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _ActorsService, factory: _ActorsService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActorsService, [{
    type: Service
  }], null, null);
})();

// src/content/examples/form-validation/src/app/shared/role.directive.ts
init_esm();
init_core();
var UniqueRoleValidator = class _UniqueRoleValidator {
  actorsService = inject(ActorsService);
  validate(control) {
    return this.actorsService.isRoleTaken(control.value).pipe(map((isTaken) => isTaken ? { uniqueRole: true } : null), catchError(() => of(null)));
  }
  static \u0275fac = function UniqueRoleValidator_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UniqueRoleValidator)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _UniqueRoleValidator, factory: _UniqueRoleValidator.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UniqueRoleValidator, [{
    type: Service
  }], null, null);
})();
var UniqueRoleValidatorDirective = class _UniqueRoleValidatorDirective {
  validator = inject(UniqueRoleValidator);
  validate(control) {
    return this.validator.validate(control);
  }
  static \u0275fac = function UniqueRoleValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UniqueRoleValidatorDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _UniqueRoleValidatorDirective, selectors: [["", "appUniqueRole", ""]], features: [\u0275\u0275ProvidersFeature([
    {
      provide: NG_ASYNC_VALIDATORS,
      useExisting: forwardRef(() => _UniqueRoleValidatorDirective),
      multi: true
    }
  ])] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UniqueRoleValidatorDirective, [{
    type: Directive,
    args: [{
      selector: "[appUniqueRole]",
      providers: [
        {
          provide: NG_ASYNC_VALIDATORS,
          useExisting: forwardRef(() => UniqueRoleValidatorDirective),
          multi: true
        }
      ]
    }]
  }], null, null);
})();

export {
  forbiddenNameValidator,
  ForbiddenValidatorDirective,
  unambiguousRoleValidator,
  UnambiguousRoleValidatorDirective,
  UniqueRoleValidator,
  UniqueRoleValidatorDirective
};
//# debugId=15bd7068-04a0-51cc-ad95-920e4d3bd739
//# sourceMappingURL=chunk-6IURXPU6.js.map
