function acessar(){
    let atenderj;
    atenderj=parseInt(document.getElementById("atender").value);
    switch(atenderj){
        case 1: 
        alert("Financeiro");
        break;
         case 2: 
        alert("Comercial");
        break;
         case 3: 
        alert("Suporte técnico");
        break;
         case 4: 
        alert("Recursos humanos");
        break;
         case 5: 
        alert("Ouvidoria");
        break;
         default: 
        alert("Selecione o atendimento ");
        break;
    }
}