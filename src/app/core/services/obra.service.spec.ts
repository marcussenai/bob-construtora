import { TestBed } from '@angular/core/testing';
import { ObraService } from './obra.service';

describe('ObraService', () => {
  let service: ObraService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObraService);
  });

  it('deve ser criado com sucesso', () => {
    expect(service).toBeTruthy();
  });

  it('deve inicializar com a lista padrão de obras', () => {
    expect(service.obras().length).toBeGreaterThan(0);
  });

  it('deve adicionar uma nova obra e atualizar o Signal reativo', () => {
    const totalInicial = service.totalObras();

    service.adicionarObra({
      nome: 'Obra de Teste Unitário',
      cliente: 'Cliente Teste',
      orcamentoTotal: 100000,
      gastosAtuais: 50000,
      progresso: 50,
      status: 'em_andamento',
      dataInicio: '2026-01-01',
      previsaoEntrega: '2026-12-31',
      engenheiroResponsavel: 'Eng. Teste'
    });

    expect(service.totalObras()).toBe(totalInicial + 1);
  });

  it('deve remover uma obra corretamente', () => {
    const primeiraObra = service.obras()[0];
    const totalInicial = service.totalObras();

    service.removerObra(primeiraObra.id);

    expect(service.totalObras()).toBe(totalInicial - 1);
    expect(service.obterPorId(primeiraObra.id)).toBeUndefined();
  });
});
