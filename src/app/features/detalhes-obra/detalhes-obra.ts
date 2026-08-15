import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, PercentPipe, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ObraService } from '../../core/services/obra.service';
import { AuthService } from '../../core/services/auth.service';
import { Obra, StatusObra } from '../../core/models/obra.model';

@Component({
  selector: 'app-detalhes-obra',
  standalone: true,
  imports: [
    CurrencyPipe,
    PercentPipe,
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatChipsModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './detalhes-obra.html',
  styleUrl: './detalhes-obra.scss'
})
export class DetalhesObraComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  protected readonly obraService = inject(ObraService);
  protected readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly obra = signal<Obra | undefined>(undefined);
  protected readonly editando = signal<boolean>(false);

  protected readonly percentualOrcamentoUsado = computed(() => {
    const o = this.obra();
    if (!o || o.orcamentoTotal === 0) return 0;
    return o.gastosAtuais / o.orcamentoTotal;
  });

  protected readonly diasRestantes = computed(() => {
    const o = this.obra();
    if (!o) return 0;
    const hoje = new Date();
    const entrega = new Date(o.previsaoEntrega);
    const diffTime = entrega.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  });

  protected form = this.fb.group({
    gastosAtuais: [0, [Validators.required, Validators.min(0)]],
    progresso: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    status: ['em_andamento' as StatusObra, [Validators.required]]
  });

  ngOnInit(): void {
    this.carregarObra();
  }

  carregarObra(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const encontrada = this.obraService.obterPorId(id);
      this.obra.set(encontrada);
      if (encontrada) {
        this.form.patchValue({
          gastosAtuais: encontrada.gastosAtuais,
          progresso: encontrada.progresso,
          status: encontrada.status
        });
      }
    }
  }

  alternarModoEdicao(): void {
    this.editando.update(v => !v);
  }

  salvarAtualizacao(): void {
    const o = this.obra();
    if (!o || this.form.invalid) return;

    const valores = this.form.getRawValue();
    this.obraService.atualizarObra(o.id, {
      gastosAtuais: valores.gastosAtuais ?? o.gastosAtuais,
      progresso: valores.progresso ?? o.progresso,
      status: valores.status as StatusObra
    });

    this.carregarObra();
    this.editando.set(false);
    this.snackBar.open('Situação da obra atualizada com sucesso!', 'OK', { duration: 3000 });
  }
}
