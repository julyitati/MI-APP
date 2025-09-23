import promptSync from 'prompt-sync';
const prompt = promptSync();


function Bienvenida() {
  const nombre = input("Ingresa tu nombre: ");
  console.log(`\nBienvenida/o ${nombre}\n`);
}

function Tareas() {
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[0] Salir\n");}

function creaciontareas (numeroTareas){
  let titulo;
  let descripcion;
  let estado;
  let Creacion;
  let dificultad;
  titulo = prompt("Ingrese el titulo de la tarea: ");
    descripcion = prompt("Ingrese la descripcion de la tarea: ");
    estado = prompt("Ingrese el estado de la tarea (P = pendiente, E = en proceso, F = finalizada, C = cancelada): ");
    creacion = new  Date(prompt("ingrese la fecha de vencimiento de la tarea: (AAAA-MM-DD)"));
    dificultad = Number(prompt("Ingrese la dificultad de la tarea (1, 2 o 3): "));
    return{
      TareaNumero: numeroTareas,
       titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        dificultad: dificultad,
        fechaVencimiento: fechaVencimiento,
        fechaCreacion: new Date()
    }

}

   const opcion = prompt("Elegí una opción: ");

    switch (opcion) {
      case "1":
        console.log("Mostrando tus tareas...");
        break;
      case "2":
        console.log("Buscando una tarea...");
        break;
      case "3":
        console.log("Agregando una nueva tarea...");
        break;
      case "0":
        console.log("¡Hasta luego!");
        rl.close();
        break;
      default:
        console.log("Opción inválida. Intenta de nuevo.\n");
        break
    }
  


function main() {
  while (salir == 1){
        coincidencia = 0;
        Bienvenida();
        Tareas();
        opcion = Number(prompt("Que desea hacer= "));
        switch (opcion){
            case 1:
                break;
            case 2:
             
            case 3:
                tarea = creaciontareas(cantidadtareas);
                tareas.push(tarea);
                cantidadtareas++;
                break;
            case 4:
               
            case 5:
                eleccion2 = Number(prompt("Ingrese el numero de la tarea que desea eliminar: "));
                for (let i = 0; i < tareas.length; i++){
                    if (tareas[i].TareaNumero == eleccion2){
                        tareas[i].TareaNumero = -1;
                        coincidencia++;
                    }
                }
                if (coincidencia == 0){
                    console.log("\n");
                    console.log("No se encontro la tarea");
                    console.log("\n");
                }
                break;
            case 0:
                console.log("saliendo del programa...");
                salir = 0;
                break;
            default:
                console.log ("por favor ingrese una opcion correcta");
                break;
        }
    }

}

main();