// mc-1.2-d1
export class NodoArbol{
    constructor(valor){
        this.valor = valor
        this.hijos = []
    }

    agregarHijo(nodo){
        if(!(nodo instanceof NodoArbol)){
            throw new TypeError("El hijo debe ser una instancia de NodoArbol")
        }
        this.hijos.push(nodo)
        return nodo
    }
}