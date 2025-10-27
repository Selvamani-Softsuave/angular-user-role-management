import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SignIn } from "../sign-in/sign-in";
import { SignUp } from "../sign-up/sign-up";

const routes: Routes = [

    { path: 'signin', component: SignIn },
    { path: 'signup', component: SignUp }

];
@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthRoutingModule {

}