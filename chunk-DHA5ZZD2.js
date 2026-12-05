import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-3AATPJ6B.js";
import {
  JsonPipe
} from "./chunk-KC2MTLQO.js";
import {
  Component,
  init_core,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-AVAIUZLS.js";

// src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts
init_core();
init_core();
function ProfileEditorComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "label", 17);
    \u0275\u0275text(2, "Alias:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 18);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_46_r1 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("for", \u0275\u0275interpolate1("alias-", \u0275$index_46_r1));
    \u0275\u0275advance(2);
    \u0275\u0275property("id", \u0275\u0275interpolate1("alias-", \u0275$index_46_r1))("formControlName", \u0275$index_46_r1);
    \u0275\u0275control();
  }
}
var ProfileEditorComponent = class _ProfileEditorComponent {
  // #docregion required-validator, aliases
  formBuilder = inject(FormBuilder);
  profileForm = this.formBuilder.group({
    firstName: ["", Validators.required],
    lastName: [""],
    address: this.formBuilder.group({
      street: [""],
      city: [""],
      state: [""],
      zip: [""]
    }),
    // #enddocregion required-validator
    aliases: this.formBuilder.array([this.formBuilder.control("")])
    // #docregion required-validator
  });
  // #enddocregion required-validator, aliases
  // #docregion aliases-getter
  get aliases() {
    return this.profileForm.get("aliases");
  }
  // #enddocregion aliases-getter
  updateProfile() {
    this.profileForm.patchValue({
      firstName: "Nancy",
      address: {
        street: "123 Drew Street"
      }
    });
  }
  // #docregion add-alias
  addAlias() {
    this.aliases.push(this.formBuilder.control(""));
  }
  // #enddocregion add-alias
  // #docregion on-submit
  onSubmit() {
    console.warn(this.profileForm.value);
  }
  static \u0275fac = function ProfileEditorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileEditorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileEditorComponent, selectors: [["app-profile-editor"]], decls: 41, vars: 6, consts: [[3, "ngSubmit", "formGroup"], ["for", "first-name"], ["id", "first-name", "type", "text", "formControlName", "firstName", "required", ""], ["for", "last-name"], ["id", "last-name", "type", "text", "formControlName", "lastName"], ["formGroupName", "address"], ["for", "street"], ["id", "street", "type", "text", "formControlName", "street"], ["for", "city"], ["id", "city", "type", "text", "formControlName", "city"], ["for", "state"], ["id", "state", "type", "text", "formControlName", "state"], ["for", "zip"], ["id", "zip", "type", "text", "formControlName", "zip"], ["formArrayName", "aliases"], ["type", "button", 3, "click"], ["type", "submit", 3, "disabled"], [3, "for"], ["type", "text", 3, "id", "formControlName"]], template: function ProfileEditorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form", 0);
      \u0275\u0275listener("ngSubmit", function ProfileEditorComponent_Template_form_ngSubmit_0_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(1, "label", 1);
      \u0275\u0275text(2, "First Name: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "input", 2);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "label", 3);
      \u0275\u0275text(5, "Last Name: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "input", 4);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 5)(8, "h2");
      \u0275\u0275text(9, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "label", 6);
      \u0275\u0275text(11, "Street: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "label", 8);
      \u0275\u0275text(14, "City: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "label", 10);
      \u0275\u0275text(17, "State: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 11);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "label", 12);
      \u0275\u0275text(20, "Zip Code: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "input", 13);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 14)(23, "h2");
      \u0275\u0275text(24, "Aliases");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "button", 15);
      \u0275\u0275listener("click", function ProfileEditorComponent_Template_button_click_25_listener() {
        return ctx.addAlias();
      });
      \u0275\u0275text(26, "+ Add another alias");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(27, ProfileEditorComponent_For_28_Template, 4, 5, "div", null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p");
      \u0275\u0275text(30, "Complete the form to enable button.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "button", 16);
      \u0275\u0275text(32, "Submit");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(33, "hr");
      \u0275\u0275elementStart(34, "p");
      \u0275\u0275text(35);
      \u0275\u0275pipe(36, "json");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "p");
      \u0275\u0275text(38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "button", 15);
      \u0275\u0275listener("click", function ProfileEditorComponent_Template_button_click_39_listener() {
        return ctx.updateProfile();
      });
      \u0275\u0275text(40, "Update Profile");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("formGroup", ctx.profileForm);
      \u0275\u0275advance(3);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275control();
      \u0275\u0275advance(6);
      \u0275\u0275repeater(ctx.aliases.controls);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.profileForm.valid);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("Form Value: ", \u0275\u0275pipeBind1(36, 4, ctx.profileForm.value));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Form Status: ", ctx.profileForm.status);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, JsonPipe], styles: ["\nform[_ngcontent-%COMP%] {\n  padding-top: 1rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin: .5em 0;\n  font-weight: bold;\n}\n/*# sourceMappingURL=profile-editor.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfileEditorComponent, [{
    type: Component,
    args: [{ selector: "app-profile-editor", imports: [ReactiveFormsModule, JsonPipe], template: '<!-- #docplaster -->\n<!-- #docregion ng-submit -->\n<form [formGroup]="profileForm" (ngSubmit)="onSubmit()">\n  <!-- #enddocregion ng-submit -->\n  <label for="first-name">First Name: </label>\n  <input id="first-name" type="text" formControlName="firstName" required />\n\n  <label for="last-name">Last Name: </label>\n  <input id="last-name" type="text" formControlName="lastName" />\n\n  <div formGroupName="address">\n    <h2>Address</h2>\n\n    <label for="street">Street: </label>\n    <input id="street" type="text" formControlName="street" />\n\n    <label for="city">City: </label>\n    <input id="city" type="text" formControlName="city" />\n\n    <label for="state">State: </label>\n    <input id="state" type="text" formControlName="state" />\n\n    <label for="zip">Zip Code: </label>\n    <input id="zip" type="text" formControlName="zip" />\n  </div>\n\n  <!-- #docregion formarrayname -->\n  <div formArrayName="aliases">\n    <h2>Aliases</h2>\n    <button type="button" (click)="addAlias()">+ Add another alias</button>\n\n    @for (alias of aliases.controls; track $index; let i = $index) {\n      <div>\n        <!-- The repeated alias template -->\n        <label for="alias-{{ i }}">Alias:</label>\n        <input id="alias-{{ i }}" type="text" [formControlName]="i" />\n      </div>\n    }\n  </div>\n  <!-- #enddocregion formarrayname -->\n\n  <!-- #docregion submit-button -->\n  <p>Complete the form to enable button.</p>\n  <button type="submit" [disabled]="!profileForm.valid">Submit</button>\n  <!-- #enddocregion submit-button -->\n</form>\n\n<hr />\n\n<p>Form Value: {{ profileForm.value | json }}</p>\n\n<!-- #docregion display-status -->\n<p>Form Status: {{ profileForm.status }}</p>\n<!-- #enddocregion display-status -->\n\n<button type="button" (click)="updateProfile()">Update Profile</button>\n', styles: ["/* src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.css */\nform {\n  padding-top: 1rem;\n}\nlabel {\n  display: block;\n  margin: .5em 0;\n  font-weight: bold;\n}\n/*# sourceMappingURL=profile-editor.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileEditorComponent, { className: "ProfileEditorComponent", filePath: "src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts", lineNumber: 15 });
})();

export {
  ProfileEditorComponent
};
//# debugId=746cf5e1-5b65-53cc-9eac-b57830068b04
//# sourceMappingURL=chunk-DHA5ZZD2.js.map
