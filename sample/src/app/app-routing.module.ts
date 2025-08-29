import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { HomeComponent } from './core/components/home/home.component';
import { EmployeeRegistrationComponent } from './core/components/employee-registration/employee-registration.component';
import { EmployeeComponent } from './core/components/employee/employee.component';
import { InputComponent } from './core/components/input/input.component';
import { PipesConceptsComponent } from './core/components/pipes-concepts/pipes-concepts.component';
import { Task1Component } from './core/components/task1/task1.component';

const routes: Routes = [
  { path: '', redirectTo: '/app', pathMatch: 'full' },
  {
    path: 'app', component: NavbarComponent, children: [
      { path: 'home', component: HomeComponent },
      { path: 'input', component: InputComponent },
      { path: 'pipes-concepts', component: PipesConceptsComponent },
      { path: 'employee-registration', component: EmployeeRegistrationComponent },
      { path: 'employee', component: EmployeeComponent },
      { path: 'task1', component: Task1Component },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
