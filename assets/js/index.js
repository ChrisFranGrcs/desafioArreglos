let chilePeso = new Intl.NumberFormat("es-CL",
    {
        style: "currency",
        currency: "CLP"
    });

function postTemplate(post)
{
    let template = `<div class="container card">
    <div class=card-img>
        <img src="${post.imagen}"></img>
    </div>
    <div class=card-body>
        <h1 class=mdTxt>${post.titulo}</h1>
        <p class=smTxt>${post.descripcion}</p>
        <p class=smTxt><i class="fa-solid fa-location-dot"></i>${post.direccion}</p> 
        <p class=smTxt><i class="fa-solid fa-bed"></i>${post.nHabita} | <i class="fa-solid fa-bath"></i>${post.nBanos}</p>
        <p class=smTxt>${chilePeso.format(post.precio)}</p>
        ${post.posibleFumar === true ? "<p class='esPosible smTxt'><i class='fa-solid fa-smoking'></i>Permitido Fumar</p>":
            "<p class='noEsPosible smTxt'><i class='fa-solid fa-ban-smoking'></i>No se permite fumar</p>"}
        ${post.posibleMascota === true ? "<p class='esPosible smTxt'><i class='fa-solid fa-paw'></i>Mascotas Permitidas</p>":
            "<p class='noEsPosible smTxt'><i class='fa-solid fa-ban'></i>No se permiten mascotas</p>"}
    </div>
    </div>`

    return template;
}

function addPost(elem, posts, mod)
{
    for (let i=0;i<(posts.length-mod);i++)
    {
        let container = document.querySelector(elem);
        container.innerHTML += postTemplate(posts[i]);
    }
}

const ventas = [{imagen:"https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg", 
               titulo:"Apartamento de lujo en zona exclusiva", 
               descripcion: "Este departamento de lujo esta ubicado en una exclusiva zana residencial",
               direccion: "123 luxury lane, Prestige Suburb CA 45678",
               nHabita:4,
               nBanos:4,
               precio:5000,
               posibleFumar:false,
               posibleMascota:false},

               {imagen:"https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
                titulo:"Apartamento acogedor en la montaña",
                descripcion:"Este acogedor apartamento está situado en lo alto de una montaña con impresionantes vistas",
                direccion:"789 Mountain Road, Summit Peaks CA 23456",
                nHabita:2,
                nBanos:1,
                precio:1200,
                posibleFumar:true,
                posibleMascota:true,
               },
            
               {imagen:"https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
                titulo:"Penthouse do lujo en terraza panoramica",
                descripcion:"Este penthouse de lujo ofrece una terraza panoramica con vistas espectaculares",
                direccion:"567 Skyline Avenue, Skyview City CA 56789",
                nHabita:3,
                nBanos:3,
                precio:4500,
                posibleFumar:false,
                posibleMascota:true,
               },
               
               {imagen:"assets/img/house-4212707_1280.jpg",
                titulo:"Casa en poblado rural",
                descripcion:"Esta casa se encuentra en un tranquilo pueblo rural.",
                direccion:"234 Lostroad, Farmville CA 67890",
                nHabita:2,
                nBanos:1,
                precio:2400,
                posibleFumar:true,
                posibleMascota:true,
               }];

const alquileres = [{imagen:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60", 
               titulo:"Apartamento en el centro de la ciudad", 
               descripcion: "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
               direccion: "123 Main Street, Anytown, CA 91234",
               nHabita:2,
               nBanos:2,
               precio:2000,
               posibleFumar:false,
               posibleMascota:true},

               {imagen:"https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                titulo:"Apartamento luminoso con vista al mar",
                descripcion:"Este hermoso apartamento ofrece una vista impresionante al mar",
                direccion:"456 Ocean Avenue, Seaside Town, CA 56789",
                nHabita:3,
                nBanos:3,
                precio:2500,
                posibleFumar:true,
                posibleMascota:true,
               },
            
               {imagen:"https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
                titulo:"Condominio moderno en zona residencial",
                descripcion:"Este elegante condominio moderno está ubicado en una tranquila zona residencial",
                direccion:"123 Main Street, Anytown, CA 91234",
                nHabita:2,
                nBanos:2,
                precio:2200,
                posibleFumar:false,
                posibleMascota:false,
               },
               
               {imagen:"assets/img/cottage-6781912_1280.jpg",
                titulo:"Cabaña con cercania a lago",
                descripcion:"Esta cabaña tiene acceso a un lago cercano.",
                direccion:"768 Lakeside Avenue, Bluewater Town CA 12345",
                nHabita:2,
                nBanos:1,
                precio:1500,
                posibleFumar:true,
                posibleMascota:false,
               }];

if (document.querySelector(".gallery-ventas") && document.querySelector(".gallery-alquileres")!=null)
{
    addPost(".gallery-ventas", ventas, 1);
    addPost(".gallery-alquileres",  alquileres, 1);
}
else if (document.querySelector(".gallery-ventas")!=null) 
{
    addPost(".gallery-ventas", ventas, 0);
}
else if (document.querySelector(".gallery-alquileres")!=null)
{
    addPost(".gallery-alquileres", alquileres, 0);
}

