import {
  ForbiddenValidatorDirective,
  UnambiguousRoleValidatorDirective,
  UniqueRoleValidatorDirective
} from "./chunk-6IURXPU6.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-3AATPJ6B.js";
import {
  Component,
  init_core,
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
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AVAIUZLS.js";

// src/content/examples/form-validation/src/app/template/actor-form-template.component.ts
init_core();
init_core();
var _c0 = () => ({ updateOn: "blur" });
function ActorFormTemplateComponent_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name is required.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name must be at least 4 characters long.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Name cannot be Bob.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275conditionalCreate(1, ActorFormTemplateComponent_Conditional_12_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275conditionalCreate(2, ActorFormTemplateComponent_Conditional_12_Conditional_2_Template, 2, 0, "div");
    \u0275\u0275conditionalCreate(3, ActorFormTemplateComponent_Conditional_12_Conditional_3_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const name_r2 = \u0275\u0275reference(11);
    \u0275\u0275advance();
    \u0275\u0275conditional(name_r2.hasError("required") ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(name_r2.hasError("minlength") ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(name_r2.hasError("forbiddenName") ? 3 : -1);
  }
}
function ActorFormTemplateComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Validating...");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Role is already taken.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275conditionalCreate(1, ActorFormTemplateComponent_Conditional_19_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const role_r3 = \u0275\u0275reference(17);
    \u0275\u0275advance();
    \u0275\u0275conditional(role_r3.hasError("uniqueRole") ? 1 : -1);
  }
}
function ActorFormTemplateComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Name cannot match role.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const skill_r4 = ctx.$implicit;
    \u0275\u0275property("value", skill_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(skill_r4);
  }
}
function ActorFormTemplateComponent_Conditional_28_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Skill is required.");
    \u0275\u0275elementEnd();
  }
}
function ActorFormTemplateComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275conditionalCreate(1, ActorFormTemplateComponent_Conditional_28_Conditional_1_Template, 2, 0, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const skill_r5 = \u0275\u0275reference(25);
    \u0275\u0275advance();
    \u0275\u0275conditional(skill_r5.errors["required"] ? 1 : -1);
  }
}
function ActorFormTemplateComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 19);
    \u0275\u0275listener("click", function ActorFormTemplateComponent_Conditional_35_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      \u0275\u0275nextContext();
      const actorForm_r6 = \u0275\u0275reference(4);
      return \u0275\u0275resetView(actorForm_r6.resetForm({}));
    });
    \u0275\u0275text(4, "Add new actor");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const actorForm_r6 = \u0275\u0275reference(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("You've submitted your actor, ", actorForm_r6.value.name, "!");
  }
}
var ActorFormTemplateComponent = class _ActorFormTemplateComponent {
  skills = ["Method Acting", "Singing", "Dancing", "Swordfighting"];
  actor = { name: "Tom Cruise", role: "Romeo", skill: this.skills[3] };
  static \u0275fac = function ActorFormTemplateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ActorFormTemplateComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActorFormTemplateComponent, selectors: [["app-actor-form-template"]], decls: 36, vars: 15, consts: [["actorForm", "ngForm"], ["name", "ngModel"], ["role", "ngModel"], ["skill", "ngModel"], ["appUnambiguousRole", ""], [3, "hidden"], [1, "cross-validation"], [1, "form-group"], ["for", "name"], ["type", "text", "id", "name", "name", "name", "required", "", "minlength", "4", "appForbiddenName", "bob", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "alert"], ["for", "role"], ["type", "text", "id", "role", "name", "role", "appUniqueRole", "", 3, "ngModelChange", "ngModel", "ngModelOptions"], [1, "alert", "role-errors"], [1, "cross-validation-error-message", "alert"], ["for", "skill"], ["id", "skill", "name", "skill", "required", "", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "submit", 3, "disabled"], ["type", "button", 3, "click"], [1, "submitted-message"]], template: function ActorFormTemplateComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div")(1, "h2");
      \u0275\u0275text(2, "Template-Driven Form");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "form", 4, 0)(5, "div", 5)(6, "div", 6)(7, "div", 7)(8, "label", 8);
      \u0275\u0275text(9, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 9, 1);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ActorFormTemplateComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.actor.name, $event) || (ctx.actor.name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, ActorFormTemplateComponent_Conditional_12_Template, 4, 3, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 7)(14, "label", 11);
      \u0275\u0275text(15, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 12, 2);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ActorFormTemplateComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.actor.role, $event) || (ctx.actor.role = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(18, ActorFormTemplateComponent_Conditional_18_Template, 2, 0, "div");
      \u0275\u0275conditionalCreate(19, ActorFormTemplateComponent_Conditional_19_Template, 2, 1, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(20, ActorFormTemplateComponent_Conditional_20_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 7)(22, "label", 15);
      \u0275\u0275text(23, "Skill");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "select", 16, 3);
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function ActorFormTemplateComponent_Template_select_ngModelChange_24_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.actor.skill, $event) || (ctx.actor.skill = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275repeaterCreate(26, ActorFormTemplateComponent_For_27_Template, 2, 2, "option", 17, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(28, ActorFormTemplateComponent_Conditional_28_Template, 2, 1, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p");
      \u0275\u0275text(30, "Complete the form to enable the Submit button.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "button", 18);
      \u0275\u0275text(32, "Submit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "button", 19);
      \u0275\u0275listener("click", function ActorFormTemplateComponent_Template_button_click_33_listener() {
        \u0275\u0275restoreView(_r1);
        const actorForm_r6 = \u0275\u0275reference(4);
        return \u0275\u0275resetView(actorForm_r6.resetForm({}));
      });
      \u0275\u0275text(34, "Reset");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(35, ActorFormTemplateComponent_Conditional_35_Template, 5, 1, "div", 20);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const actorForm_r6 = \u0275\u0275reference(4);
      const name_r2 = \u0275\u0275reference(11);
      const role_r3 = \u0275\u0275reference(17);
      const skill_r5 = \u0275\u0275reference(25);
      \u0275\u0275advance(5);
      \u0275\u0275property("hidden", actorForm_r6.submitted);
      \u0275\u0275advance();
      \u0275\u0275classProp("cross-validation-error", actorForm_r6.hasError("unambiguousRole") && (actorForm_r6.touched || actorForm_r6.dirty));
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.actor.name);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275conditional(name_r2.invalid && (name_r2.dirty || name_r2.touched) ? 12 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.actor.role);
      \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(14, _c0));
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275conditional(role_r3.pending ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(role_r3.invalid ? 19 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(actorForm_r6.hasError("unambiguousRole") && (actorForm_r6.touched || actorForm_r6.dirty) ? 20 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.actor.skill);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.skills);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(skill_r5.errors && skill_r5.touched ? 28 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", actorForm_r6.invalid);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(actorForm_r6.submitted ? 35 : -1);
    }
  }, dependencies: [
    UnambiguousRoleValidatorDirective,
    FormsModule,
    \u0275NgNoValidate,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MinLengthValidator,
    NgModel,
    NgForm,
    ForbiddenValidatorDirective,
    UniqueRoleValidatorDirective
  ], styles: ["\n.cross-validation-error[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border-left: 5px solid #a94442;\n}\n/*# sourceMappingURL=actor-form-template.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActorFormTemplateComponent, [{
    type: Component,
    args: [{ selector: "app-actor-form-template", imports: [
      UnambiguousRoleValidatorDirective,
      FormsModule,
      ForbiddenValidatorDirective,
      UniqueRoleValidatorDirective
    ], template: `<!-- #docregion -->
<div>
  <h2>Template-Driven Form</h2>
  <!-- #docregion cross-validation-register-validator -->
  <form #actorForm="ngForm" appUnambiguousRole>
    <!-- #enddocregion cross-validation-register-validator -->
    <div [hidden]="actorForm.submitted">
      <div
        class="cross-validation"
        [class.cross-validation-error]="
          actorForm.hasError('unambiguousRole') && (actorForm.touched || actorForm.dirty)
        "
      >
        <div class="form-group">
          <label for="name">Name</label>
          <!-- #docregion name-with-error-msg -->
          <!-- #docregion name-input -->
          <input
            type="text"
            id="name"
            name="name"
            class="form-control"
            required
            minlength="4"
            appForbiddenName="bob"
            [(ngModel)]="actor.name"
            #name="ngModel"
          />
          <!-- #enddocregion name-input -->

          @if (name.invalid && (name.dirty || name.touched)) {
            <div class="alert">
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
          <!-- #docregion role-input -->
          <input
            type="text"
            id="role"
            name="role"
            #role="ngModel"
            [(ngModel)]="actor.role"
            [ngModelOptions]="{updateOn: 'blur'}"
            appUniqueRole
          />
          <!-- #enddocregion role-input -->
          @if (role.pending) {
            <div>Validating...</div>
          }
          @if (role.invalid) {
            <div class="alert role-errors">
              @if (role.hasError('uniqueRole')) {
                <div>Role is already taken.</div>
              }
            </div>
          }
        </div>

        <!-- #docregion cross-validation-error-message -->
        @if (actorForm.hasError('unambiguousRole') && (actorForm.touched || actorForm.dirty)) {
          <div class="cross-validation-error-message alert">Name cannot match role.</div>
        }
        <!-- #enddocregion cross-validation-error-message -->
      </div>

      <div class="form-group">
        <label for="skill">Skill</label>
        <select id="skill" name="skill" required [(ngModel)]="actor.skill" #skill="ngModel">
          @for (skill of skills; track $index) {
            <option [value]="skill">{{ skill }}</option>
          }
        </select>

        @if (skill.errors && skill.touched) {
          <div class="alert">
            @if (skill.errors['required']) {
              <div>Skill is required.</div>
            }
          </div>
        }
      </div>

      <p>Complete the form to enable the Submit button.</p>
      <button type="submit" [disabled]="actorForm.invalid">Submit</button>
      <button type="button" (click)="actorForm.resetForm({})">Reset</button>
    </div>

    @if (actorForm.submitted) {
      <div class="submitted-message">
        <p>You've submitted your actor, {{ actorForm.value.name }}!</p>
        <button type="button" (click)="actorForm.resetForm({})">Add new actor</button>
      </div>
    }
  </form>
</div>
`, styles: ["/* src/content/examples/form-validation/src/app/template/actor-form-template.component.css */\n.cross-validation-error input {\n  border-left: 5px solid #a94442;\n}\n/*# sourceMappingURL=actor-form-template.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActorFormTemplateComponent, { className: "ActorFormTemplateComponent", filePath: "src/content/examples/form-validation/src/app/template/actor-form-template.component.ts", lineNumber: 18 });
})();

export {
  ActorFormTemplateComponent
};
//# debugId=43a4f0e0-3303-5bb1-825e-c9b1cfdbecd1
//# sourceMappingURL=chunk-E3VA2LAF.js.map
