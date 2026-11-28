
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoceService } from './services/doce';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  doces: any[] = [];
  nome = '';
  preco: any = '';
  quantidade: any = '';
  categoria = '';
  id = '';

  constructor(private service: DoceService) {
    this.listar();
  }

  listar() {
    this.service.listar().subscribe(dados => {
      this.doces = dados;
    });
  }

  salvar() {
    if (
      !this.nome.trim() ||
      this.preco === '' ||
      this.quantidade === '' ||
      !this.categoria
    ) {
      return;
    }

    const doce = {
      nome: this.nome.trim(),
      preco: Number(this.preco),
      quantidade: Number(this.quantidade),
      categoria: this.categoria
    };

    if (this.id) {
      this.service.editar(this.id, doce).subscribe(() => {
        this.limpar();
        this.listar();
      });
    } else {
      this.service.cadastrar(doce).subscribe(() => {
        this.limpar();
        this.listar();
      });
    }
  }

  editar(doce: any) {
    this.nome = doce.nome;
    this.preco = doce.preco;
    this.quantidade = doce.quantidade;
    this.categoria = doce.categoria;
    this.id = doce._id;
  }

  excluir(id: string) {
    if (!id) return;

    this.service.excluir(id).subscribe(() => {
      this.listar();
    });
  }

  limpar() {
    this.nome = '';
    this.preco = '';
    this.quantidade = '';
    this.categoria = '';
    this.id = '';
  }
}
