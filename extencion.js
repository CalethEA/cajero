function registrar(){
    const user = document.getElementById("user").value.trim();
    const pin = document.getElementById("pin").value.trim();

    if (!user || !pin) {
     alert("debe ingresar usuariop y pin");
     return;

    }


 const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
 
 if (usuario[user]){
    alert("El usuario ya existe");
    
 }else {
    usuario[user]= {pin:pin, saldo: 0};
    localStorage.setItem("usuario",JSON.stringify(usuario));
    alert("usuario registrado con exito");

 }
   
}
function login(){
    const user = document.getElementById("user").value.trim();
    const pin = document.getElementById("pin").value.trim();
    const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

    if (usuario[user]&& usuario[user].pin === pin ){
        localStorage.setItem("usuario_actual",JSON.stringify({usuario: user }));
        window.location.href = "cajero.html";
    } else {
        alert("credenciales incorrectas"); 
    }
}
