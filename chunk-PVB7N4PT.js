import {
  UniqueRoleValidator,
  forbiddenNameValidator,
  unambiguousRoleValidator
} from "./chunk-6IURXPU6.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  RequiredValidator,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  init_core,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";

// src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.ts
init_core();
init_core();
function ActorFormReactiveComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name is required.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name must be at least 4 characters long.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name cannot be Bob.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275conditionalCreate(1, ActorFormReactiveComponent_Conditional_11_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275conditionalCreate(2, ActorFormReactiveComponent_Conditional_11_Conditional_2_Template, 2, 0, "div");
    \u0275\u0275conditionalCreate(3, ActorFormReactiveComponent_Conditional_11_Conditional_3_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.name.hasError("required") ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.name.hasError("minlength") ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.name.hasError("forbiddenName") ? 3 : -1);
  }
}
function ActorFormReactiveComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Validating...");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Role is already taken.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275conditionalCreate(1, ActorFormReactiveComponent_Conditional_17_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.role.hasError("uniqueRole") ? 1 : -1);
  }
}
function ActorFormReactiveComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, " Name cannot match role or audiences will be confused. ");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const skill_r3 = ctx.$implicit;
    \u0275\u0275property("value", skill_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(skill_r3);
  }
}
function ActorFormReactiveComponent_Conditional_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Skill is required.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormReactiveComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275conditionalCreate(1, ActorFormReactiveComponent_Conditional_25_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.skill.hasError("required") ? 1 : -1);
  }
}
function ActorFormReactiveComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 19);
    \u0275\u0275listener("click", function ActorFormReactiveComponent_Conditional_32_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      \u0275\u0275nextContext();
      const formDir_r4 = \u0275\u0275reference(4);
      return \u0275\u0275resetView(formDir_r4.resetForm({}));
    });
    \u0275\u0275text(4, "Add new actor");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("You've submitted your actor, ", ctx_r1.actorForm.value.name, "!");
  }
}
var ActorFormReactiveComponent = class _ActorFormReactiveComponent {
  roleValidator = inject(UniqueRoleValidator);
  skills = ["Method Acting", "Singing", "Dancing", "Swordfighting"];
  actor = { name: "Tom Cruise", role: "Romeo", skill: this.skills[3] };
  actorForm = new FormGroup({
    name: new FormControl(this.actor.name, [
      Validators.required,
      Validators.minLength(4),
      forbiddenNameValidator(/bob/i)
    ]),
    role: new FormControl(this.actor.role, {
      asyncValidators: [this.roleValidator.validate.bind(this.roleValidator)],
      updateOn: "blur"
    }),
    skill: new FormControl(this.actor.skill, Validators.required)
  }, { validators: unambiguousRoleValidator });
  // <-- add custom validator at the FormGroup level
  get name() {
    return this.actorForm.get("name");
  }
  get skill() {
    return this.actorForm.get("skill");
  }
  get role() {
    return this.actorForm.get("role");
  }
  static \u0275fac = function ActorFormReactiveComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ActorFormReactiveComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActorFormReactiveComponent, selectors: [["app-actor-form-reactive"]], decls: 33, vars: 11, consts: [["formDir", "ngForm"], [1, "container"], [3, "formGroup"], [3, "hidden"], [1, "cross-validation"], [1, "form-group"], ["for", "name"], ["type", "text", "id", "name", "formControlName", "name", "required", "", 1, "form-control"], [1, "alert", "alert-danger"], ["for", "role"], ["type", "text", "id", "role", "formControlName", "role", 1, "form-control"], [1, "alert", "alert-danger", "role-errors"], [1, "cross-validation-error-message", "alert", "alert-danger"], ["for", "skill"], ["id", "skill", "formControlName", "skill", "required", "", 1, "form-control"], [3, "value"], ["type", "submit", 1, "btn", "btn-default", 3, "disabled"], ["type", "button", 1, "btn", "btn-default", 3, "click"], [1, "submitted-message"], ["type", "button", 3, "click"]], template: function ActorFormReactiveComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "h2");
      \u0275\u0275text(2, "Reactive Form");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "form", 2, 0)(5, "div", 3)(6, "div", 4)(7, "div", 5)(8, "label", 6);
      \u0275\u0275text(9, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(11, ActorFormReactiveComponent_Conditional_11_Template, 4, 3, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 5)(13, "label", 9);
      \u0275\u0275text(14, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "input", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(16, ActorFormReactiveComponent_Conditional_16_Template, 2, 0, "div");
      \u0275\u0275conditionalCreate(17, ActorFormReactiveComponent_Conditional_17_Template, 2, 1, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, ActorFormReactiveComponent_Conditional_18_Template, 2, 0, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 5)(20, "label", 13);
      \u0275\u0275text(21, "Skill");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "select", 14);
      \u0275\u0275controlCreate();
      \u0275\u0275repeaterCreate(23, ActorFormReactiveComponent_For_24_Template, 2, 2, "option", 15, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(25, ActorFormReactiveComponent_Conditional_25_Template, 2, 1, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "p");
      \u0275\u0275text(27, "Complete the form to enable the Submit button.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 16);
      \u0275\u0275text(29, "Submit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 17);
      \u0275\u0275listener("click", function ActorFormReactiveComponent_Template_button_click_30_listener() {
        \u0275\u0275restoreView(_r1);
        const formDir_r4 = \u0275\u0275reference(4);
        return \u0275\u0275resetView(formDir_r4.resetForm({}));
      });
      \u0275\u0275text(31, "Reset");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(32, ActorFormReactiveComponent_Conditional_32_Template, 5, 1, "div", 18);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const formDir_r4 = \u0275\u0275reference(4);
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.actorForm);
      \u0275\u0275advance(2);
      \u0275\u0275property("hidden", formDir_r4.submitted);
      \u0275\u0275advance();
      \u0275\u0275classProp("cross-validation-error", ctx.actorForm.hasError("unambiguousRole") && (ctx.actorForm.touched || ctx.actorForm.dirty));
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.name.invalid && (ctx.name.dirty || ctx.name.touched) ? 11 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.role.pending ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.role.invalid ? 17 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.actorForm.hasError("unambiguousRole") && (ctx.actorForm.touched || ctx.actorForm.dirty) ? 18 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.skills);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.skill.invalid && ctx.skill.touched ? 25 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.actorForm.invalid);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(formDir_r4.submitted ? 32 : -1);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, FormGroupDirective, FormControlName], styles: ["\n.cross-validation-error[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border-left: 5px solid red;\n}\n/*# sourceMappingURL=actor-form-reactive.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActorFormReactiveComponent, [{
    type: Component,
    args: [{ selector: "app-actor-form-reactive", imports: [ReactiveFormsModule], template: `<!-- #docregion -->
<div class="container">
  <h2>Reactive Form</h2>

  <form [formGroup]="actorForm" #formDir="ngForm">
    <div [hidden]="formDir.submitted">
      <div
        class="cross-validation"
        [class.cross-validation-error]="
          actorForm.hasError('unambiguousRole') && (actorForm.touched || actorForm.dirty)
        "
      >
        <div class="form-group">
          <label for="name">Name</label>
          <!-- #docregion name-with-error-msg -->
          <input type="text" id="name" class="form-control" formControlName="name" required />

          @if (name.invalid && (name.dirty || name.touched)) {
            <div class="alert alert-danger">
              @if (name.hasError('required')) {
                <div>Name is required.</div>
              }
              @if (name.hasError('minlength')) {
                <div>Name must be at least 4 characters long.</div>
              }
              @if (name.hasError('forbiddenName')) {
                <div>Name cannot be Bob.</div>
              }
            </div>
          }
          <!-- #enddocregion name-with-error-msg -->
        </div>

        <div class="form-group">
          <label for="role">Role</label>
          <input type="text" id="role" class="form-control" formControlName="role" />

          @if (role.pending) {
            <div>Validating...</div>
          }
          @if (role.invalid) {
            <div class="alert alert-danger role-errors">
              @if (role.hasError('uniqueRole')) {
                <div>Role is already taken.</div>
              }
            </div>
          }
        </div>

        <!-- #docregion cross-validation-error-message -->
        @if (actorForm.hasError('unambiguousRole') && (actorForm.touched || actorForm.dirty)) {
          <div class="cross-validation-error-message alert alert-danger">
            Name cannot match role or audiences will be confused.
          </div>
        }
        <!-- #enddocregion cross-validation-error-message -->
      </div>

      <div class="form-group">
        <label for="skill">Skill</label>
        <select id="skill" class="form-control" formControlName="skill" required>
          @for (skill of skills; track $index) {
            <option [value]="skill">{{ skill }}</option>
          }
        </select>

        @if (skill.invalid && skill.touched) {
          <div class="alert alert-danger">
            @if (skill.hasError('required')) {
              <div>Skill is required.</div>
            }
          </div>
        }
      </div>

      <p>Complete the form to enable the Submit button.</p>
      <button type="submit" class="btn btn-default" [disabled]="actorForm.invalid">Submit</button>
      <button type="button" class="btn btn-default" (click)="formDir.resetForm({})">Reset</button>
    </div>
  </form>

  @if (formDir.submitted) {
    <div class="submitted-message">
      <p>You've submitted your actor, {{ actorForm.value.name }}!</p>
      <button type="button" (click)="formDir.resetForm({})">Add new actor</button>
    </div>
  }
</div>
`, styles: ["/* src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.css */\n.cross-validation-error input {\n  border-left: 5px solid red;\n}\n/*# sourceMappingURL=actor-form-reactive.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActorFormReactiveComponent, { className: "ActorFormReactiveComponent", filePath: "src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.ts", lineNumber: 14 });
})();

export {
  ActorFormReactiveComponent
};
//# debugId=78a1bc61-8bbe-51c2-9d98-1e29cd0f9f75
//# sourceMappingURL=chunk-PVB7N4PT.js.map
