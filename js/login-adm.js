function logar(){
  const user = document.getElementById("user").value;
  const senha = document.getElementById("senha").value;

  if(user === "tpv.com" && senha === "tpv"){
    window.location.href = "adm.html";
  } else {
    alert("Usuário ou senha incorretos");
  }
}
