import { Routes } from "@angular/router";
import { Profile } from "./profile/profile";
import { Home } from "./home/home";

export const routes: Routes = [
  { path: "profile/:id", component: Profile },
  { path: "home", component: Home },
];
