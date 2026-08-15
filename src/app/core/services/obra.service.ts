import { Injectable, signal, computed } from '@angular/core';
import { Obra } from '../models/obra.model';

@Injectable({
  providedIn: 'root'
})
export class ObraService {
  private readonly STORAGE_KEY = 'bob_construtora_obras';

  private readonly obrasIniciais: Obra[] = [
    {
      id: '1',
      nome: 'Residencial Bela Vista',
      cliente: 'Construtora Alfa',
      orcamentoTotal: 1500000,
      gastosAtuais: 450000,
      progresso: 30,
      status: 'em_andamento',
      dataInicio: '2026-01-10',
      previsaoEntrega: '2026-12-20',
      engenheiroResponsavel: 'Eng. Roberto Alves'
    },
    {
      id: '2',
      nome: 'Centro Comercial Orion',
      cliente: 'Investimentos Beta',
      orcamentoTotal: 3200000,
      gastosAtuais: 2800000,
      progresso: 75,
      status: 'atrasada',
      dataInicio: '2025-06-01',
      previsaoEntrega: '2026-07-30',
      engenheiroResponsavel: 'Eng. Mariana Costa'
    },
    {
      id: '3',
      nome: 'Ponte das Garças',
      cliente: 'Prefeitura Municipal',
      orcamentoTotal: 800000,
      gastosAtuais: 800000,
      progresso: 100,
      status: 'concluida',
      dataInicio: '2025-02-15',
      previsaoEntrega: '2026-03-01',
      engenheiroResponsavel: 'Eng. Carlos Silva'
    }
  ];

  private readonly _obras = signal<Obra[]>(this.carregarStorage());

  readonly obras = this._obras.asReadonly();

  readonly totalObras = computed(() => this._obras().length);

  readonly obrasEmAndamento = computed(
    () => this._obras().filter(o => o.status === 'em_andamento').length
  );

  readonly obrasAtrasadas = computed(
    () => this._obras().filter(o => o.status === 'atrasada').length
  );

  readonly orcamentoTotalInvestido = computed(() =>
    this._obras().reduce((acc, o) => acc + o.orcamentoTotal, 0)
  );

  readonly totalGastos = computed(() => this._obras().reduce((acc, o) => acc + o.gastosAtuais, 0));

  obterPorId(id: string): Obra | undefined {
    return this._obras().find(o => o.id === id);
  }

  adicionarObra(novaObra: Omit<Obra, 'id'>): void {
    const obraCompleta: Obra = {
      ...novaObra,
      id: crypto.randomUUID()
    };
    this._obras.update(lista => [obraCompleta, ...lista]);
    this.salvarStorage();
  }

  atualizarObra(id: string, dadosAtualizados: Partial<Obra>): void {
    this._obras.update(lista =>
      lista.map(obra => (obra.id === id ? { ...obra, ...dadosAtualizados } : obra))
    );
    this.salvarStorage();
  }

  removerObra(id: string): void {
    this._obras.update(lista => lista.filter(o => o.id !== id));
    this.salvarStorage();
  }

  private carregarStorage(): Obra[] {
    const dados = localStorage.getItem(this.STORAGE_KEY);
    return dados ? JSON.parse(dados) : this.obrasIniciais;
  }

  private salvarStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._obras()));
  }
}
