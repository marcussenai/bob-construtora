import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ObraService } from '../../../core/services/obra.service';
import { StatusObra } from '../../../core/models/obra.model';

@Component({
  selector: 'app-nova-obra',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './nova-obra.html',
  styleUrl: './nova-obra.scss'
})
export class NovaObraComponent {
  private readonly fb = inject(FormBuilder);
  private readonly obraService = inject(ObraService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cliente: ['', [Validators.required]],
    engenheiroResponsavel: ['', [Validators.required]],
    orcamentoTotal: [0, [Validators.required, Validators.min(1)]],
    gastosAtuais: [0, [Validators.required, Validators.min(0)]],
    progresso: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    status: ['em_andamento' as StatusObra, [Validators.required]],
    dataInicio: ['', [Validators.required]],
    previsaoEntrega: ['', [Validators.required]]
  });

  salvar(): void {
    if (this.form.invalid) return;

    const formValues = this.form.getRawValue();

    this.obraService.adicionarObra({
      nome: formValues.nome!,
      cliente: formValues.cliente!,
      engenheiroResponsavel: formValues.engenheiroResponsavel!,
      orcamentoTotal: formValues.orcamentoTotal!,
      gastosAtuais: formValues.gastosAtuais!,
      progresso: formValues.progresso!,
      status: formValues.status as StatusObra,
      dataInicio: formValues.dataInicio!,
      previsaoEntrega: formValues.previsaoEntrega!
    });

    this.snackBar.open('Obra cadastrada com sucesso!', 'Fechar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });

    this.router.navigate(['/']);
  }
}
