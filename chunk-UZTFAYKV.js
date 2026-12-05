import {
  DefaultValueAccessor,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  Input,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";

// src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts
init_core();
init_core();
function DynamicFormQuestionComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "input", 1);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formControlName", ctx_r0.question().key)("id", ctx_r0.question().key)("type", ctx_r0.question().type);
    \u0275\u0275control();
  }
}
function DynamicFormQuestionComponent_Case_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r2 = ctx.$implicit;
    \u0275\u0275property("value", opt_r2.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r2.value);
  }
}
function DynamicFormQuestionComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "select", 2);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(1, DynamicFormQuestionComponent_Case_5_For_2_Template, 2, 2, "option", 4, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", ctx_r0.question().key)("formControlName", ctx_r0.question().key);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.question().options);
  }
}
function DynamicFormQuestionComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.question().label, " is required");
  }
}
var DynamicFormQuestionComponent = class _DynamicFormQuestionComponent {
  question = input.required(
    ...ngDevMode ? [{ debugName: "question" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = input.required(
    ...ngDevMode ? [{ debugName: "form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  get isValid() {
    return this.form().controls[this.question().key].valid;
  }
  static \u0275fac = function DynamicFormQuestionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DynamicFormQuestionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DynamicFormQuestionComponent, selectors: [["app-question"]], inputs: { question: [1, "question"], form: [1, "form"] }, decls: 7, vars: 5, consts: [[3, "formGroup"], [3, "formControlName", "id", "type"], [3, "id", "formControlName"], [1, "errorMessage"], [3, "value"]], template: function DynamicFormQuestionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "label");
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div");
      \u0275\u0275conditionalCreate(4, DynamicFormQuestionComponent_Case_4_Template, 1, 3, "input", 1)(5, DynamicFormQuestionComponent_Case_5_Template, 3, 2, "select", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, DynamicFormQuestionComponent_Conditional_6_Template, 2, 1, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_3_0;
      \u0275\u0275property("formGroup", ctx.form());
      \u0275\u0275advance();
      \u0275\u0275attribute("for", ctx.question().key);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.question().label);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_3_0 = ctx.question().controlType) === "textbox" ? 4 : tmp_3_0 === "dropdown" ? 5 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.isValid ? 6 : -1);
    }
  }, dependencies: [ReactiveFormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DynamicFormQuestionComponent, [{
    type: Component,
    args: [{ selector: "app-question", imports: [ReactiveFormsModule], template: `<!-- #docregion -->
<div [formGroup]="form()">
  <label [attr.for]="question().key">{{ question().label }}</label>

  <div>
    @switch (question().controlType) {
      @case ('textbox') {
        <input [formControlName]="question().key" [id]="question().key" [type]="question().type" />
      }
      @case ('dropdown') {
        <select [id]="question().key" [formControlName]="question().key">
          @for (opt of question().options; track opt) {
            <option [value]="opt.key">{{ opt.value }}</option>
          }
        </select>
      }
    }
  </div>

  @if (!isValid) {
    <div class="errorMessage">{{ question().label }} is required</div>
  }
</div>
` }]
  }], null, { question: [{ type: Input, args: [{ isSignal: true, alias: "question", required: true }] }], form: [{ type: Input, args: [{ isSignal: true, alias: "form", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DynamicFormQuestionComponent, { className: "DynamicFormQuestionComponent", filePath: "src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts", lineNumber: 12 });
})();

export {
  DynamicFormQuestionComponent
};
//# debugId=ebecbfd7-873c-536b-9cea-440bc19c77fd
//# sourceMappingURL=chunk-UZTFAYKV.js.map
