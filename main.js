let reclamos = [];
let ultimoId = 1; // Inicializa el contador de IDs
let salir = false; // Controla la salida del menú



//funcion para generar un reclamo

function mostrarMenu() {
  return prompt(
    "Menú de Reclamos:\n" +
    "1. Crear reclamo\n" +
    "2. Ver todos los reclamos\n" +
    "3. Filtrar reclamos por estado\n" +
    "4. Cerrar un reclamo\n" +
    "5. Salir\n\n" +
    "Elige una opción:"
  );
}

function crearreclamo(){
  const nombre = prompt("nombre del cliente:")
  const descripcion = prompt("dejanos tu reclamo:")

  const nuevoReclamo = { 
    id: ultimoId++,
    cliente: nombre,
    problema: descripcion,
    estado: "abierto",
  }

  reclamos.push(nuevoReclamo) 
  alert(" reclamo generado con exito")
}

//funcion para mostrar todos los reclamos

function mostrarreclamo(lista){
  if(lista.length ===0){
    alert("no hay ticket registrados")
    return;
  }

  let mensaje = "lista de Ticket: \n\n"
  lista.forEach( (t)=>{ 
    mensaje += `ID: ${ t.id} - Cliente: ${t.cliente} - Estado: ${t.estado}\n` 
  })
  alert(mensaje)
}



//funcion para filtrar por estado

function  filtrarPorEstado(){
  const estado = prompt("que estado queres ver? (abierto/cerrado)")

  if (estado !== "abierto" && estado !== "cerrado"){
    alert("estado invalido")
    return
  }
  const filtrados= reclamos.filter(  (t)=> t.estado === estado );
  mostrarreclamo(filtrados)
}

function cerrarTicket(){
  const id = parseInt(prompt("ingresa el id del tiket a cerrar")) 
  const ticket = reclamos.find( (t)=> t.id === id )
  
  if(!ticket){
    alert("✖️ ticket no encontrado")
    return;
  }
  
  if(ticket.estado === "cerrado"){
    alert("el ticket ya esta cerrado")
    return;
  }

  const confirmar= confirm("desea cerrar el ticket?")
  if(confirmar){
    ticket.estado ="cerrado"
    alert("ticket cerrado con exito")
  }
}



// switch principal:
while(!salir){
  let opcion = mostrarMenu()

  switch(opcion){
    case "1":
      crearreclamo();
      break;
    case "2":
      mostrarreclamo(reclamos); 
      break;
    case "3":
      filtrarPorEstado();
      break;
    case "4":
      cerrarTicket();
      break;
    case "5":
      salir= confirm("estas seguro que queres salir?")
      break;
      default:
        alert("opcion invalida, intenta de nuevo")
  }
}