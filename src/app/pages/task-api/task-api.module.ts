import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TaskAPIPageRoutingModule } from './task-api-routing.module';

import { TasksAPIPage } from './task-api.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskAPIPageRoutingModule
  ],
  declarations: [TasksAPIPage]
})
export class TaskAPIPageModule {}
