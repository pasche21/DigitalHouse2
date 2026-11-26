var urlConsulta = "https://api.sheety.co/d9512417e004e6c69217306e960af283/listadoDeLaptops/hoja1";
var listaLaptops = [];

function consultarAlaApi() {
    var mensajeEstado = document.getElementById("mensajeEstado");
    mensajeEstado.innerHTML = "Cargando productos...";

    fetch(urlConsulta)
        .then(response => response.json())
        .then(datos => {
            listaLaptops = datos.hoja1 || datos;
            mensajeEstado.innerHTML = "";
            renderizarProductos(listaLaptops);
        })
        .catch(error => {
            mensajeEstado.innerHTML = "Búsqueda sin resultados";
        });
}

function renderizarProductos(arrayLaptops) {
    var contenedor = document.getElementById("contenedorProductos");
    var mensajeEstado = document.getElementById("mensajeEstado");
    contenedor.innerHTML = "";

    if (arrayLaptops.length === 0) {
        mensajeEstado.innerHTML = "Búsqueda sin resultados";
        return;
    }

    mensajeEstado.innerHTML = "";

    for (var laptop of arrayLaptops) {
        var tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <div>
                <span class="etiqueta-marca">${laptop.marca}</span>
                <h3>${laptop.modelo}</h3>
                <p class="detalle">Código: ${laptop.idLaptop}</p>
                <p class="detalle">Lanzamiento: ${laptop.lanzamiento}</p>
            </div>
            <p class="precio">$${laptop.precio}</p>
        `;

        contenedor.appendChild(tarjeta);
    }
}

function buscarPorModelo() {
    var modeloBuscado = document.getElementById("buscadorModelo").value.trim().toLowerCase();
    var mensajeEstado = document.getElementById("mensajeEstado");

    if (modeloBuscado === "") {
        renderizarProductos(listaLaptops);
        return;
    }

    var laptopEncontrada = listaLaptops.find(laptop => laptop.modelo.toLowerCase() == modeloBuscado);

    if (laptopEncontrada) {
        renderizarProductos([laptopEncontrada]);
    } else {
        document.getElementById("contenedorProductos").innerHTML = "";
        mensajeEstado.innerHTML = "Búsqueda sin resultados";
    }
}

function filtrarLaptops() {
    var marcaSeleccionada = document.getElementById("filtroMarca").value;
    var anioSeleccionado = document.getElementById("filtroAnio").value;

    var laptopsFiltradas = listaLaptops.filter(laptop => {
        var coincideMarca = marcaSeleccionada === "" || laptop.marca == marcaSeleccionada;
        var coincideAnio = anioSeleccionado === "" || laptop.lanzamiento == anioSeleccionado;
        return coincideMarca && coincideAnio;
    });

    renderizarProductos(laptopsFiltradas);
}

function mostrarTodas() {
    document.getElementById("buscadorModelo").value = "";
    document.getElementById("filtroMarca").value = "";
    document.getElementById("filtroAnio").value = "";
    renderizarProductos(listaLaptops);
}

consultarAlaApi();