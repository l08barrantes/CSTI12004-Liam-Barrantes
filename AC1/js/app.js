// app.js - Pedal Libre (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");

// ---------- Datos
const CLAVE_REGISTROS = "pedal-libre.registros";
const CLAVE_UBICACION = "pedal-libre.ubicacion";
const MINIMO_LETRAS = 3;
let catalogo = []; // se llena con el JSON
let registros = []; // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// Nombre visible de cada categoría
function nombreCategoria(categoria) {
  switch (categoria) {
    case "mantenimiento":
      return "Mantenimiento";
    case "repuesto":
      return "Repuestos";
    case "accesorio":
      return "Accesorios";
    default:
      return categoria;
  }
}

// ---------- 1. Catálogo

// Muestra los servicios de la categoría elegida y el resumen
function mostrarCatalogo() {
  const elegidos = catalogo.filter((x) => filtro.value === "todos" || x.categoria === filtro.value);
  const destacado = catalogo.find((x) => x.destacado);

  listaCatalogo.innerHTML = "";
  for (const servicio of elegidos) {
    const li = document.createElement("li");
    li.textContent = `${servicio.nombre} · ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;

    if (!servicio.disponible) {
      li.classList.add("agotado");
      li.textContent += " (agotado)";
    }

    // La marca «★ Recomendado» la pone el CSS (.destacado::after)
    if (servicio === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li);
    } else {
      listaCatalogo.append(li);
    }
  }

  const disponibles = elegidos.filter((x) => x.disponible);
  const suma = disponibles.reduce((s, x) => s + x.precio, 0);
  const promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

// Llena el select con los servicios disponibles
function llenarSelect() {
  selItem.innerHTML = "";
  for (const servicio of catalogo) {
    if (servicio.disponible) {
      const opcion = document.createElement("option");
      opcion.value = servicio.codigo;
      opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`;
      selItem.append(opcion);
    }
  }
}

// ---------- 2. Formulario

// Crea un Registro con los datos del formulario
function registroDelFormulario() {
  const item = catalogo.find((x) => x.codigo === selItem.value);
  return new Registro(cliente.value.trim(), item, cantidad.value, extra.checked);
}

// Valida, marca el error, activa el botón y muestra el total
function revisarFormulario() {
  const nombre = cliente.value.trim();
  const nombreOk = nombre.length >= MINIMO_LETRAS;
  const cantidadOk = Number(cantidad.value) >= 1;

  cliente.classList.toggle("error", nombre.length > 0 && !nombreOk);
  enviar.disabled = !(nombreOk && cantidadOk);

  const registro = registroDelFormulario();
  const total = registro.item && cantidadOk ? registro.total() : 0;
  estimado.textContent = `Total estimado: ${colones(total)}`;
}

cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 3. Historial

// Dibuja un <li> por orden con resumen()
function mostrarRegistros() {
  listaRegistros.innerHTML = "";
  for (const r of registros) {
    const li = document.createElement("li");
    li.textContent = r.resumen();
    listaRegistros.append(li);
  }
}

// Guarda el vector en localStorage
function guardarRegistros() {
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

// Lee las órdenes y las vuelve a crear como Registro
function cargarRegistros() {
  const texto = localStorage.getItem(CLAVE_REGISTROS);
  if (texto === null) {
    return;
  }
  registros = JSON.parse(texto).map((r) => new Registro(r.cliente, r.item, r.cantidad, r.extra, r.fecha));
}

// Al registrar: crea, agrega, guarda, muestra y limpia
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  registros.push(registroDelFormulario());
  guardarRegistros();
  mostrarRegistros();
  formulario.reset();
  revisarFormulario();
});

// ---------- 4. Geolocalización

// Muestra la ubicación guardada
function mostrarUbicacion(u) {
  const fecha = new Date(u.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Ubicación guardada: ${u.lat}, ${u.lng} · ${fecha}`;
}

// Pide la ubicación, la guarda y la muestra
document.getElementById("ubicar").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no permite obtener la ubicación.";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const u = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString()
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(u));
      mostrarUbicacion(u);
    },
    (error) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${error.message}`;
    }
  );
});

// ---------- Inicio

// a) Ubicación guardada
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}

// b) Historial
cargarRegistros();
mostrarRegistros();

// c) Catálogo desde el JSON
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.servicios;
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  .catch((error) => {
    listaCatalogo.textContent = "No se pudo cargar el catálogo.";
    console.error(error);
  });