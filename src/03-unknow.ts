let anyVar: any;
anyVar = true;
anyVar = undefined;
anyVar = null;
anyVar = 1;
anyVar = [];
anyVar = {};

// aqui anyVar es any y se puede asignar a cualquier tipo
let isNew: boolean = anyVar;

// aqui anyVar es any y como no hay chequeos de tipo, se pueden llamar metodos que no existen
anyVar.doSomething();
anyVar.touppercase();

// en este caso, unknowVar es unknown, por lo que no se puede asignar a cualquier tipo sin antes chequear el tipo
let unknowVar: unknown;
unknowVar = true;
unknowVar = undefined;
unknowVar = null;
unknowVar = 1;
unknowVar = [];
unknowVar = {};

// aqui no funciona porque unknowVar exige un chequeo de tipo previo
// unknowVar.doSomething();
if (typeof unknowVar === 'string') {
  unknowVar.toUpperCase();
}
if (typeof unknowVar === 'boolean') {
  let isNewV2: boolean = unknowVar;
}

/** esta funcion devuelve unknown porque no sabemos que tipo de dato va a venir en el string
 * podriamos usar any pero lo mejor es usar unknown y luego hacer un chequeo de tipo
 */
const parse = (str: string): unknown => {
  return JSON.parse(str);
};
