import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './helpers/auth.guards';


const accountModule = () => import('./account/account.module').then(x => x.AccountModule);
const clientModule = () => import('./client/client.module').then(x => x.ClientModule);
const branchModule = () => import('./branch/branch.module').then(x => x.BranchModule);
const productModule = () => import('./product/product.module').then(x => x.ProductModule); 
const orderModule = () => import('./order/order.module').then(x => x.OrderModule);
const apagarModule = () => import('./apagar/apagar.module').then(x => x.APagarModule);

const routes: Routes = [

  { path: '', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'account', loadChildren: accountModule },
  { path: 'client', loadChildren: clientModule, canActivate: [AuthGuard] },
  { path: 'branch', loadChildren: branchModule, canActivate: [AuthGuard] },
  { path: 'product', loadChildren: productModule, canActivate: [AuthGuard] },
  { path: 'order', loadChildren: orderModule, canActivate: [AuthGuard] },
  { path: 'apagar', loadChildren: apagarModule, canActivate: [AuthGuard] },
  // otherwise redirect to home
   { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
