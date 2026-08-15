import { Injectable, signal, computed } from '@angular/core';
import { Usuario } from '../models/obra.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  readonly usuariosDisponiveis: Usuario[] = [
    { id: '1', nome: 'Carlos Silva (Admin)', perfil: 'admin', avatar: 'admin_panel_settings' },
    { id: '2', nome: 'Eng. Roberto Alves', perfil: 'engenheiro', avatar: 'engineering' },
    { id: '3', nome: 'Grupo Investidor (Cliente)', perfil: 'cliente', avatar: 'person' }
  ];

  private readonly _usuarioAtual = signal<Usuario>(this.usuariosDisponiveis[0]);

  readonly usuarioAtual = this._usuarioAtual.asReadonly();

  readonly podeCadastrarObra = computed(() =>
    ['admin', 'engenheiro'].includes(this._usuarioAtual().perfil)
  );

  readonly podeExcluirObra = computed(() => this._usuarioAtual().perfil === 'admin');

  alternarPerfil(usuarioId: string): void {
    const selecionado = this.usuariosDisponiveis.find(u => u.id === usuarioId);
    if (selecionado) {
      this._usuarioAtual.set(selecionado);
    }
  }
}