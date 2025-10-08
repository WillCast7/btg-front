import { FoundsInitializer, FoundsInterface } from "./founds-interface";
import { UserInitializer, UserInterface } from "./user-interface";

export interface TransactionInterface {
    id?: number;
    monto: number;
    tipo: string;
    fcreacion: Date;
    fedicion: Date;
    usuario: UserInterface;
    fondo: FoundsInterface;
}


export const TransactionInitializer: TransactionInterface = {
    id: 0,
    monto: 0,
    tipo: '', 
    fcreacion: new Date(),
    fedicion: new Date(),
    usuario: UserInitializer,
    fondo: FoundsInitializer
};
