
const modal = document.querySelector(".modal-container");
const tbody = document.querySelector('tbody')
const sNome  =  document.querySelector('#m-nome')
const sTelefone = document.querySelector('#m-telefone')
const sEmail = document.querySelector('#m-email')
const btnSalvar =  document.querySelector('#btnSalvar')

const inputusuario = document.querySelector("#usuario");
const inpusenha = document.querySelector("#senha");
const labefloat = document.querySelector('.labe-float')
const topLabelSenha = document.querySelector("#topLabelSenha");

let itens = [];
let itemPost = []
let id;
let data
const url = "http://localhost:5199/";

 //GetItensDconstB = () => JSON.parse(localStorage.getItem('dbNewBanc')) ?? []
//const SetItensDB = () => localStorage.setItem('dbNewBanc', JSON.stringify(itens))

async function GetItensDBAPI(){

  const response = await fetch(url + "api/person/get");     
  itens = await response.json();
  tbody.innerHTML = "";
    itens.forEach((item, index) => {
      populaGrid(item, index);
    });    

}


let listPessoa = {
  nome: '',  
  telefone: '',
  email: ''
}

const ini = {
 
};

async function SetItensDB() {
   await fetch(`${url}api/person/save`, {
     method: "POST",
     headers: {
       Accept: "application/json",
       "Content-Type": "application/json",
     },

     body: JSON.stringify(listPessoa),
   })
     .then((response) => response.json())
     .then(() => {
       GetItensDBAPI();
     });
  
}

//GetItensDB = () => JSON.parse(fetch(url + "WeatherForecast")) ?? []

loadItens()

function loadItens(){
   tbody.innerHTML = "";
   itens = GetItensDBAPI()
  
}


async function openModal(edit = false, index = 0) {
  modal.classList.add("active");   
   if (edit) {
    const response = await fetch(`${url}api/person/${index}`);
    itens = await response.json();  

     sNome.value = itens.name;
     sTelefone.value = itens.telephone;
     sEmail.value = itens.email;
     id = index;
   } else {
     sNome.value = "";
     sTelefone.value = "";
     sEmail.value = "";
   }
  modal.onClick = (e) => {
    if (e.target.className.indexOf("modal-container")!= - 1){
        e.target.classList.remove('active')
    }
  };
}

function editar(index){
  openModal(true,index)
}

async function excluir(index) {
  
  await fetch(url + "api/person/delete/" + index, {
      method: "DELETE",
    }).then((response) => response.json());
  
  loadItens();

}

async function update(){
  itens.name =  sNome.value
  itens.telephone =  sTelefone.value
  itens.email = sEmail.value
  itens.id = id

  const requestOptions = {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(itens),
  };

  await fetch(`${url}api/person/update`, 
    {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(itens)
  }).then(() => {
    loadItens();
  });
}

function populaGrid(item, index){

   
    const tr =  document.createElement('tr')

    tr.innerHTML = `
                <td>${item.name}</td>
                <td>${item.telephone}</td>
                <td>${item.email}</td>
                <td class="acao">
                    <button onclick="editar(${item.id})"><i class="bx bx-edit"></i></button>
                    <button onclick="excluir(${item.id})"><i class="bx bx-trash"></i></button>
                </td>
    `;
    tbody.appendChild(tr)
}

btnSalvar.onclick = e =>{

    if(sNome.value == '' || sTelefone.value == '' || sEmail.value == ''){
        return;
    }
    e.preventDefault()
   var item = [];
    if(id != undefined){
        update()
    }else{
        listPessoa.name =  sNome.value
        listPessoa.telephone =  sTelefone.value
        listPessoa.email =  sEmail.value
         SetItensDB();
      }

   
    modal.classList.remove('active')
    loadItens()
    id = undefined

}
