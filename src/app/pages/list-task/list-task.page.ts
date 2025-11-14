// import { ViewDidEnter, ViewDidLeave, ViewWillEnter, ViewWillLeave } from '@ionic/angular';
// ionViewWillEnter() {
//   console.log("antes de entrar a la vista donde estan las tareas");
// }
// ionViewDidEnter() {
//   console.log("ya entramos a la vista donde estan las tareas");
// }
// ionViewWillLeave() {
//   console.log("saliendo de la vista para entrar a ora");
// }
// ionViewDidLeave() {
//   console.log("ya salimos de la vista de las tareas");
// }

import { Component, OnDestroy, OnInit } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';
import { Tasks } from 'src/app/models/tasks'; // Importamos el modelo
import { TasksServiceService } from 'src/app/services/tasks-service.service'; // Importamos el servicio
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-task',
  templateUrl: './list-task.page.html',
  styleUrls: ['./list-task.page.scss'],
})




export class ListTaskPage implements ViewDidEnter, OnInit, OnDestroy {
  tasks: Tasks[] = [];
  isOnline: boolean = true;
  private networStatusSub!: Subscription; //declaro la variable para guardar el estado de la red

  constructor(private service: TasksServiceService, private router: Router) {}

  ngOnInit(): void {
    this.networStatusSub = this.service.isOnline$.subscribe(status => {
      this.isOnline = status;
    });
  }

  ngOnDestroy(): void {
    if (this.networStatusSub) {
      this.networStatusSub.unsubscribe();
    }
  }

  //metodo para mostar los detalles de la tarea

  GoToDetails(id: number){
    this.router.navigate([`details/${id}`])
  }

  //metodo para realizar una tarea 

  private showNetworkAlert(status: boolean){
    const alerEl = document.getElementById('network-alert');
  }



  // Creamos una función para obtener las tareas
  async loadTasks() {
    if (this.isOnline){ //agregamos la condicion de si isonline es verdadero muestre las tareas
    this.tasks = await this.service.getAllTasks();
    }
  }

  ionViewDidEnter(): void {
    this.loadTasks(); // Este hook se ejecuta después de entrar a la página
  }

  // Método para completar una tarea
  async completedTasks(id: number) {
    if (this.isOnline) { //agregamos la condicion de si isonline es verdadero permita completar la tarea
      await this.service.completedTask(id);
      await this.loadTasks();
    }
  }

  // Método para eliminar una tarea
  async deleteTasks(id: number) {
    if (this.isOnline) {//agregamos la condicion de si isonline es verdadero permita eliminar la tarea
    await this.service.deleteTask(id);
    await this.loadTasks();
    }
  }
}