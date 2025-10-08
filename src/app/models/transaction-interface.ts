export interface TransactionInterface {
    correo: string;
    fcreacion: Date;
    fedicion: Date;
    id: number;
    monto: number;
    nombres: string;
    telefono: string;

}


export const TransactionInitializer: TransactionInterface = {
    correo: "",
    fcreacion: new Date(),
    fedicion: new Date(),
    id: 0,
    monto: 0,
    nombres: "",
    telefono: ""
}; 
