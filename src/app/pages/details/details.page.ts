import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Tasks } from 'src/app/models/tasks';
import { TasksServiceService } from 'src/app/services/tasks-service.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
})
export class DetailsPage implements OnInit {

  detalle: number | null = null;
  task: Tasks | null = null;

  constructor(private router: ActivatedRoute, private service: TasksServiceService) { }

  async ngOnInit() {
    const id = this.router.snapshot.paramMap.get('id');
    this.detalle = id ? parseInt(id, 10) : null;

    if (this.detalle !== null) {
      this.task = await this.service.getAllTasks()
      .then(tasks => tasks.find(t => t.id === this.detalle) || null);
    }
  }

  


}
