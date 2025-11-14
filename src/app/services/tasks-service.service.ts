import { Injectable } from '@angular/core';
import { Tasks } from '../models/tasks'; //Importamos el modelo
import { Storage } from '@ionic/storage-angular'; //Importamos el storage
import { Network } from '@capacitor/network'; //Importamos el network
import { BehaviorSubject } from 'rxjs'; //para obtener el ultimo valor dado
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class TasksServiceService {

  //Creamos un arreglo para las tareas por hacer y completadas
  tasks: Tasks[] = []
  tasksCompleted: Tasks[] = []
  private isOnlineSubject = new BehaviorSubject<boolean>(true); //vriable para almacenar os datos
  isOnline$ = this.isOnlineSubject.asObservable(); //variable de tipo observable

  constructor( private storage: Storage) {
    this.initStorage()
    this.monitorNetwork() //instanciamos el metodo 
   }

   
  private async initStorage(){
    await this.storage.create()
    this.loadTasks()
  }

  //Método para monitorear el estado de la red
  private monitorNetwork(){
    Network.addListener('networkStatusChange', status =>{
      this.isOnlineSubject.next(status.connected)
      console.log('Network status changed: ${status.connected ? "online" : "offline"}') 
    })

    this.checkInitialNetworkStatus()
  }

  private async checkInitialNetworkStatus(){
    const status = await Network.getStatus()
    this.isOnlineSubject.next (status.connected)
  }



  // creamos un nuevo método para recuperar todas lass tareas
  private async loadTasks(){
    const storedTask = await this.storage.get('tasks')
    const storedTaskCompleted = await this.storage.get('tasksCompleted')
    this.tasks = storedTask || []
    this.tasksCompleted = storedTaskCompleted || []
  }


  // id unico para las tareas
  private generateId(): number {
  return this.tasks.length > 0
    ? Math.max(...this.tasks.map(t => t.id)) + 1
    : 1;
}


  //Creamos los métodos para optener las tareas por hacer y realizadas
  async getAllTasks(): Promise<Tasks[]>{
    return this.tasks
  }


  async getCompletedTasks(): Promise<Tasks[]>{
    return this.tasksCompleted 
  }

  //Creamos el método para agregar o crear tareas
  //async addTask(newTask: Tasks): Promise<void>{
    //this.tasks.push(newTask)
    //await this.storage.set('tasks', this.tasks)
    //this.tasks.forEach((el) =>{
      //console.log(JSON.stringify(el))
    //})
  //}

  //adtask para id unico 
  async addTask(newTask: Tasks): Promise<void> {
  newTask.id = this.generateId(); // <--- ID único aquí
  this.tasks.push(newTask);
  await this.storage.set('tasks', this.tasks);
  this.tasks.forEach((el) => {
    console.log(JSON.stringify(el));
  });
}


  //Creamos el método para eliminar
  async deleteTask(id: number): Promise<void>{
    this.tasks = this.tasks.filter(task=> task.id !== id)
    await this.storage.set('tasks', this.tasks)
  }

  //Método para actualizar las tareas
  private updateTasksCompleted(task: Tasks){
    if(task.completed){
      if(!this.tasksCompleted.find(t=> t.id === task.id)){
        this.tasksCompleted.push(task)
      }
    }else{
      this.tasksCompleted = this.tasksCompleted.filter(t=> t.id !== task.id)
    }
  }

  //Método para completar las tareas
  async completedTask(id:number): Promise<void> {
    const task = this.tasks.find(task=> task.id === id)
    if(task){
      task.completed = !task.completed
      this.updateTasksCompleted(task)
      await this.storage.set('tasks', this.tasks)
      await this.storage.set('tasksCompleted', this.tasksCompleted)
      this.tasksCompleted.forEach((el)=>{
        console.log(JSON.stringify(el))
      })
    }
  }

  //Método para identificar las tareas completadas
  async addTasksCompleted(taskCompleted: Tasks): Promise<void>{
    if(taskCompleted.completed && !this.tasksCompleted.find(t=> t.id === taskCompleted.id)){
      this.tasksCompleted.push(taskCompleted)
      await this.storage.set('tasksCompleted', this.tasksCompleted)
    }
  }

  //metodo para seeccionar y guardar la foto en Base64

  async selectPhoto(): Promise<string | undefined> {
    try{
      const photo = await Camera.getPhoto({
        quality: 90,
        source: CameraSource.Photos,
        resultType: CameraResultType.Base64,
      });

      //construimos la url base64 persistente 
      const base64Data = `data:image/jpeg;base64,${photo.base64String}`;
      return base64Data;
    } catch (error){
      console.error('Error: ', error);
      return undefined;
    }
  }

  




}
