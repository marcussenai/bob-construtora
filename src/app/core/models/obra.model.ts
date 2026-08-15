export type StatusObra = 'em_andamento' | 'atrasada' | 'concluida';
export type PerfilUsuario = 'admin' | 'engenheiro' | 'cliente';

export interface Usuario {
  id: string;
  nome: string;
  perfil: PerfilUsuario;
  avatar: string;
}

export interface Obra {
  id: string;
  nome: string;
  cliente: string;
  orcamentoTotal: number;
  gastosAtuais: number;
  progresso: number;
  status: StatusObra;
  dataInicio: string;
  previsaoEntrega: string;
  engenheiroResponsavel: string;
}
