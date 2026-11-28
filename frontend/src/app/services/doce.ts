import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DoceService {

  private api = 'http://localhost:3000/doces';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<any[]>(this.api);
  }

  cadastrar(doce: any) {
    return this.http.post(this.api, doce);
  }

  editar(id: string, doce: any) {
    return this.http.put(`${this.api}/${id}`, doce);
  }

  excluir(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}