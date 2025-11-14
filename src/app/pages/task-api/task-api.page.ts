import { Component, OnInit } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { TaskAPIService } from 'src/app/services/taks-api.service';

@Component({
  selector: 'app-tasks-api',
  templateUrl: './task-api.page.html',
  styleUrls: ['./task-api.page.scss'],
})
export class TasksAPIPage implements OnInit {

  tasks: any[] = [];
  errorMessage: string | null = null;
  isLoading: boolean = false;

  page: number = 1;
  limit: number = 10;
  finish: boolean = false;

  constructor(
    private apiService: TaskAPIService,
    private loadingController: LoadingController
  ) {}

  ionViewDidEnter() {
    this.loadTask();
  }

  ngOnInit() {
    this.loadTask();
  }

  // Método para cargar las tareas
  async loadTask(): Promise<void> {

    if(this.isLoading) return; //aseguramos que retorne un valor verdadero

    this.isLoading = true;
    const loading = await this.loadingController.create({
      message: 'Cargando tareas...',
      spinner: 'crescent',
      duration: 5000
    });

    await loading.present();

    this.apiService.getAllTasks(this.page, this.limit).subscribe({
      next: (data) => {
        this.tasks = data;
        this.isLoading = false;
        loading.dismiss();
      },
      error: (error) => {
        this.errorMessage = error;
        this.isLoading = false;
        loading.dismiss();
      }
    });
  }

  // Estos métodos deben ir fuera del subscribe 
  goToNextPage() {
    this.page++;
    if (this.page >= 20) {
      this.finish = true;
    }

    this.loadTask();
  }

  goToPreviousPage() {
    if (this.page > 1) {
      this.page--;
      this.loadTask();
    }
  }
}
