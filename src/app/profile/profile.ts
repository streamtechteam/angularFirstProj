import { LowerCasePipe, SlicePipe, UpperCasePipe } from "@angular/common";
import { Component } from "@angular/core";
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { TestPipe } from "../test-pipe";

@Component({
  selector: "app-profile",
  imports: [
    ReactiveFormsModule,
    FormsModule,
    LowerCasePipe,
    UpperCasePipe,
    SlicePipe,
    TestPipe,
  ],
  templateUrl: "./profile.html",
  styleUrl: "./profile.css",
})
export class Profile {
  profileid!: string;
  userForm: FormGroup = new FormGroup({
    username: new FormControl("", Validators.required),
    email: new FormControl("", [Validators.email, Validators.required]),
    phone: new FormControl("", Validators.pattern("[0-9]{10}")),
  });
  // username = "";
  // email = "";
  constructor(private route: ActivatedRoute) {
    route.params.subscribe((params) => {
      this.profileid = params["id"];
    });
    this.userForm.controls["username"].valueChanges.subscribe((value) => {
      console.log(value);
    });
    // this.profileid = route.snapshot.params["id"];
  }
  onSubmit() {
    // console.log(this.username);
  }
}
