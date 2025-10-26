function postTemplate(post)
{
    let template = `<div class="container card">
    <div class=card-img>
        <img src="${post.imagen}"></img>
    </div>
    <div class=card-body>
        <h1 class=mdTxt>${post.titulo}</h1>
        <h2 class=smTxt>${post.descripcion}</h2>
        <p class=smTxt>${post.direccion}</p> 
        <p class=smTxt>${post.nHabita} ${post.nBanos}</p>
        <p class=smTxt>${post.precio}</p>
        ${post.posibleFumar === true ? "<p class='esPosible smTxt'>Permitido Fumar</p>":
            "<p class='noEsPosible smTxt'>No se permite fumar</p>"}
        ${post.posibleMascota === true ? "<p class='esPosible smTxt'>Mascotas Permitidas</p>":
            "<p class='noEsPosible smTxt'>No se permiten mascotas</p>"}
    </div>
    </div>`

    return template;
}

const ventas = [{imagen:"assets/img/01.jpg", 
               titulo:"Apartamento de lujo en zona exclusiva", 
               descripcion: "Este departamento de lujo esta ubicado en una exclusiva zana residencial",
               direccion: "123 luxury lane, Prestige Suburb CA 45678",
               nHabita:4,
               nBanos:4,
               precio:5000,
               posibleFumar:false,
               posibleMascota:true},
               {imagen:"assets/img/01.jpg",
                titulo:"Apartamento acogedor en la montaña",
                descripcion:"Este acogedor apartamento está situado en lo alto de una montaña con impresionantes vistas",
                direccion:"789 Mountain Road, Summit Peaks CA 23456",
                nHabita:2,
                nBanos:1,
                precio:1200,
                posibleFumar:true,
                posibleMascota:true,
               }];

function addPost(elem, posts)
{
    let container = document.querySelector(elem);
    posts.forEach(post => {
        container.innerHTML += postTemplate(post);
    });
}

addPost(".gallery-ventas", ventas);

