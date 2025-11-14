import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskAPIService { 

  // Definimos la ruta de nuesta API
  private API: string = 'https://jsonplaceholder.typicode.com/todos';

  // Inyectamos el servicio
  constructor(private http: HttpClient) { } 

  // Creamos método para mostrar tareas
  getAllTasks( page: number = 1, limit: number = 10 ): Observable<any[]> {

    const params = new HttpParams()
      .set('_page', page.toString())
      .set('_limit', limit.toString());

    return this.http.get<any[]>(this.API,{params}).pipe( 
      catchError(error => this.handleError(error)) 
    );
  }

  // Método para manejar errores de llamados API
  private handleError(error: HttpErrorResponse) { 
    
    let errorMessage = 'Ocurrió un error desconocido!'; 

    // Diferenciar entre errores del cliente y del servidor
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      switch (error.status) { 
        case 0: 
          errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión a Internet.'; 
          break;
        case 404: 
          errorMessage = 'Error 404: Recurso no encontrado.'; 
          break;
        case 500: 
          errorMessage = 'Error interno del servidor.'; 
          break;
        default: 
          errorMessage = `Código de error: ${error.status}. Mensaje: ${error.message}`; 
      }
    }

    console.error(errorMessage);
    
    return throwError(() => errorMessage); 
  }

} 