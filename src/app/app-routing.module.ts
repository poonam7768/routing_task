import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./component/home-dashboard/home-dashboard.component";
import { UsreDashboardComponent } from "./component/usre-dashboard/usre-dashboard.component";
import { ProductDashboardComponent } from "./component/product-dashboard/product-dashboard.component";


const routes :Routes =[
    {
        path :'',//Base_Url
        component: HomeDashboardComponent
    },
    {
       path: 'home',//Base_Url/home
       component : HomeDashboardComponent
    },
    {
        path: 'user',//Base_Url/user
        component : UsreDashboardComponent 
    },
    {
        path:'product',//Base_Url/product
        component : ProductDashboardComponent
    }
]



@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {

}