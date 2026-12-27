import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductDashboardComponent } from "./components/product-dashboard/product-dashboard.component";
import { TDFormComponent } from "./components/td-form/td-form.component";
import { UsersComponent } from "./components/users/users.component";
import { ReactiveFormsExampleComponent } from "./components/reactive-forms-example/reactive-forms-example.component";

const routes: Routes = [
    {
        path: '',
        component: ReactiveFormsExampleComponent
    },
    {
        path: 'temForm',
        component: TDFormComponent
    },
    {
        path: 'products',
        component: ProductDashboardComponent
    },
    {
        path : 'users',
        component : UsersComponent
    },
    {
        path : 'reactiveForm',
        component : ReactiveFormsExampleComponent
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
