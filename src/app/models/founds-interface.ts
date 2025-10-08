

export interface FoundsInterface {
    id: number;
    nombre: string;
    montomin: number;
    categoria: string;
    fcreacion: Date;
    fedicion: Date;
}


export const FoundsInitializer: FoundsInterface = {
    id: 0,
    nombre: '',
    montomin: 0,
    categoria: '',
    fcreacion: new Date(),
    fedicion: new Date()
};