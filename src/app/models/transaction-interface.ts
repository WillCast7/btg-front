export interface TransactionInterface {
    id?: number;
    monto: number;
    tipo: string;
    fcreacion: Date;
    fedicion: Date;
    usuario: number;
    fondo: number;
}


export const TransactionInitializer: TransactionInterface = {
    id: 0,
    monto: 0,
    tipo: '', 
    fcreacion: new Date(),
    fedicion: new Date(),
    usuario: 0,
    fondo: 0
};
