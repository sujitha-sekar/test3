import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './components/home/home.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CommonComponent } from './components/common/common.component';
import { EmployeeComponent } from './components/employee/employee.component';
import { EmployeeRegistrationComponent } from './components/employee-registration/employee-registration.component';
import { SnackbarComponent } from './components/snackbar/snackbar.component';
import { MaterialModule } from '../material/material.module';
import { SharedModule } from '../shared/shared.module';
import { StyleDirective } from './directives/style.directive';
import { InputValidDirective } from './directives/input-valid.directive';
import { IfConditionDirective } from './directives/if-condition.directive';
import { ToolTipDirective } from './directives/tool-tip.directive';
import { ExpanHostDirective } from './directives/expan-host.directive';
import { InputDirective } from './directives/input.directive';
import { InputComponent } from './components/input/input.component';
import { AgePipe } from './pipes/age.pipe';
import { PipesConceptsComponent } from './components/pipes-concepts/pipes-concepts.component';
import { FilterPipe } from './pipes/filter.pipe';
import { PercentPipe } from './pipes/percent.pipe';
import { TextFilterPipe } from './pipes/text-filter.pipe';
import { HighlightPipe } from './pipes/highlight.pipe';
import { CalDatesPipe } from './pipes/cal-dates.pipe';
import { Task1Component } from './components/task1/task1.component';
import { DateFormatePipe } from './pipes/date-formate.pipe';


@NgModule({
  declarations: [
    HomeComponent,
    NavbarComponent,
    CommonComponent,
    EmployeeComponent,
    EmployeeRegistrationComponent,
    SnackbarComponent,
    StyleDirective,
    InputValidDirective,
    IfConditionDirective,
    ToolTipDirective,
    ExpanHostDirective,
    InputDirective,
    InputComponent,
    AgePipe,
    PipesConceptsComponent,
    FilterPipe,
    PercentPipe,
    TextFilterPipe,
    HighlightPipe,
    CalDatesPipe,
    Task1Component,
    DateFormatePipe,
  ],
  imports: [
    CommonModule,
    MaterialModule,
    SharedModule
  ]
})
export class CoreModule { }
