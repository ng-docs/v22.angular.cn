import {
  DynamicFormComponent
} from "./chunk-XSFG66Y2.js";
import "./chunk-UZTFAYKV.js";
import "./chunk-3AATPJ6B.js";
import {
  AsyncPipe
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  Injectable,
  init_core,
  init_esm,
  inject,
  of,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-AVAIUZLS.js";
import "./chunk-XBTFA2XY.js";

// src/content/examples/dynamic-form/src/app/app.component.ts
init_core();

// src/content/examples/dynamic-form/src/app/question.service.ts
init_core();

// src/content/examples/dynamic-form/src/app/question-base.ts
var QuestionBase = class {
  value;
  key;
  label;
  required;
  order;
  controlType;
  type;
  options;
  constructor(options = {}) {
    this.value = options.value;
    this.key = options.key || "";
    this.label = options.label || "";
    this.required = !!options.required;
    this.order = options.order === void 0 ? 1 : options.order;
    this.controlType = options.controlType || "";
    this.type = options.type || "";
    this.options = options.options || [];
  }
};

// src/content/examples/dynamic-form/src/app/question-dropdown.ts
var DropdownQuestion = class extends QuestionBase {
  controlType = "dropdown";
};

// src/content/examples/dynamic-form/src/app/question-textbox.ts
var TextboxQuestion = class extends QuestionBase {
  controlType = "textbox";
};

// src/content/examples/dynamic-form/src/app/question.service.ts
init_esm();
init_core();
var QuestionService = class _QuestionService {
  // TODO: get from a remote source of question metadata
  getQuestions() {
    const questions = [
      new DropdownQuestion({
        key: "favoriteAnimal",
        label: "Favorite Animal",
        options: [
          { key: "cat", value: "Cat" },
          { key: "dog", value: "Dog" },
          { key: "horse", value: "Horse" },
          { key: "capybara", value: "Capybara" }
        ],
        order: 3
      }),
      new TextboxQuestion({
        key: "firstName",
        label: "First name",
        value: "Alex",
        required: true,
        order: 1
      }),
      new TextboxQuestion({
        key: "emailAddress",
        label: "Email",
        type: "email",
        order: 2
      })
    ];
    return of(questions.sort((a, b) => a.order - b.order));
  }
  static \u0275fac = function QuestionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _QuestionService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _QuestionService, factory: _QuestionService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuestionService, [{
    type: Injectable
  }], null, null);
})();

// src/content/examples/dynamic-form/src/app/app.component.ts
init_core();
var AppComponent = class _AppComponent {
  questions$ = inject(QuestionService).getQuestions();
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], features: [\u0275\u0275ProvidersFeature([QuestionService])], decls: 5, vars: 3, consts: [[3, "questions"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div")(1, "h2");
      \u0275\u0275text(2, "Job Application for Heroes");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-dynamic-form", 0);
      \u0275\u0275pipe(4, "async");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("questions", \u0275\u0275pipeBind1(4, 1, ctx.questions$));
    }
  }, dependencies: [DynamicFormComponent, AsyncPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{
      selector: "app-root",
      template: `
    <div>
      <h2>Job Application for Heroes</h2>
      <app-dynamic-form [questions]="questions$ | async" />
    </div>
  `,
      providers: [QuestionService],
      imports: [AsyncPipe, DynamicFormComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/dynamic-form/src/app/app.component.ts", lineNumber: 22 });
})();
export {
  AppComponent
};
//# debugId=2f1d7e67-4f19-5863-a317-f90f99e87157
//# sourceMappingURL=chunk-ZGAN6EVH.js.map
