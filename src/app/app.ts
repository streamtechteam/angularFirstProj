import { Component, signal } from "@angular/core";
import { FormControl, FormsModule } from "@angular/forms";
import { Highlight } from "./highlight";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  title = new FormControl("Hello Angular 16 with Vite and TS");
  showTitle() {
    alert(this.title);
  }
}
