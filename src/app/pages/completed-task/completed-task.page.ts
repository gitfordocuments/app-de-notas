import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';
import { Tasks } from 'src/app/models/tasks'; //Importamos el MODELO
import { TasksServiceService } from 'src/app/services/tasks-service.service'; //Importamos el SERVICIO

import { Subscription } from 'rxjs';

@Component({
  selector: 'app-completed-task',
  templateUrl: './completed-task.page.html',
  styleUrls: ['./completed-task.page.scss'],
})
export class CompletedTaskPage implements ViewDidEnter, OnInit, OnDestroy {

  isOnline: boolean = true;
  private networStatusSub!: Subscription;

  //Agregamos el nuevo arreglo
  tasksCompleted: Tasks[] = []

  // Inyectamos el servicio de tareas en el constructor para poder acceder a sus métodos
  constructor(private service: TasksServiceService) {}

  // ngOnInit se ejecuta cuando se crea la página
  ngOnInit(): void {
    this.networStatusSub = this.service.isOnline$.subscribe(status => {
      this.isOnline = status;
    });
  }

  // ngOnDestroy se ejecuta cuando la página se destruye
  ngOnDestroy(): void {
    if (this.networStatusSub) {
      this.networStatusSub.unsubscribe();
    }
  }

  // Método para mostrar alerta de red (todavía sin implementación)
  private showNetworkAlert(status: boolean){
    const alerEl = document.getElementById('network-alert');
  }

  // Aqui se carga la lista actualizada de tareas completadas cada vez que el usuario entra a la página
  ionViewDidEnter(): void{
    this.loadTasksCompleted()
  }

  // Método que obtiene todas las tareas completadas desde el servicio
  async loadTasksCompleted(){
    if (this.isOnline){ //agregamos la condicion de si isonline es verdadero muestre las tareas
      this.tasksCompleted = await this.service.getCompletedTasks()
    }
  }
}
