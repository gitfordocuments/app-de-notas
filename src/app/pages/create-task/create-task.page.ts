import { Component, OnDestroy, OnInit } from '@angular/core';
import { ViewDidEnter } from '@ionic/angular';
import { Tasks } from 'src/app/models/tasks'; // Importamos el modelo 
import { TasksServiceService } from 'src/app/services/tasks-service.service'; // Importamos el servicio
import { Subscription } from 'rxjs'; 

@Component({
  selector: 'app-create-task',
  templateUrl: './create-task.page.html',
  styleUrls: ['./create-task.page.scss']
})
export class CreateTaskPage implements OnInit, OnDestroy, ViewDidEnter {

  isOnline: boolean = true;
  private networStatusSub!: Subscription; // declaro la variable para guardar el estado de la red
  photoUrl?: string // varable donde voy a almacenar la foto

  // Creamos las variables que vamos a usar
  titleTask: string = '';
  //counterId: number = 1;

  // Creamos una instancia del servicio
  constructor(private service: TasksServiceService) {}

  
  ngOnInit(): void {
    // Nos suscribimos al observable que indica el estado de la red
    this.networStatusSub = this.service.isOnline$.subscribe(status => {
      this.isOnline = status;
    });
  }

  ngOnDestroy(): void {
    // Limpiamos la suscripción para no tener fugas de memoria
    if (this.networStatusSub) {
      this.networStatusSub.unsubscribe();
    }
  }
  // MÉTODO PARA MOSTRAR ALERTA DE RED
  
  private showNetworkAlert(status: boolean){
    const alerEl = document.getElementById('network-alert');
  }

 
  ionViewDidEnter(): void {
    console.log("ya entramos a la vista de crear tarea");
  }

  //addTasksFunction(): void {
    //if (this.isOnline && this.titleTask.trim() !== '') {
      //const newTask: Tasks = {
        //id: this.counterId++,
        //name: this.titleTask,
        //completed: false,
        //photoUrl: this.photoUrl
      //};
      // Agregamos la tarea usando el servicio
      //this.service.addTask(newTask);
      // Limpiamos el campo de texto
      //this.titleTask = '';
      //this.photoUrl = undefined
    //}
  //}

  //adtask para id unico
  addTasksFunction(): void {
  if (this.isOnline && this.titleTask.trim() !== '') {
    const newTask: Tasks = {
      id: 0, // Se reemplaza automáticamente en el servicio
      name: this.titleTask,
      completed: false,
      photoUrl: this.photoUrl
    };

    this.service.addTask(newTask);
    this.titleTask = '';
    this.photoUrl = undefined;
  }
}


  //metodo para seleccionar la foto

  async selectPhoto(){
    const photoPath = await this.service.selectPhoto();
    if(photoPath){
      this.photoUrl = photoPath
    }else{
      console.log("no hay fot selecionada")
    }
  }

}
