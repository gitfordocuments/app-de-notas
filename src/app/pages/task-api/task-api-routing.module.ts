import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TasksAPIPage } from './task-api.page';

const routes: Routes = [
  {
    path: '',
    component: TasksAPIPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskAPIPageRoutingModule {}
