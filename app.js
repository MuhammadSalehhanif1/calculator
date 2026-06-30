function btnclick (a){
    var getInp = document.getElementById("inp")
    getInp.value += a 
}

function eq(){
    getinp=document.getElementById("inp")
    getinp.value=eval(getinp.value)
}
function clr(){
    getinp=document.getElementById("inp")
    getinp.value= getinp.value.slice(0,-1)


}
function clrall(){
    getinp=document.getElementById("inp")
    getinp.value=""

}