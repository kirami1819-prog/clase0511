a=parseInt(prompt("ingrese a:"));
b=parseInt(prompt("ingrese b:"));
var suma=a+b
document.writeln("<h1>suma: ",suma,"</h1>");
var resta=a-b
document.writeln("<h1>resta: ",resta,"</h1>");
var producto=a*b
document.writeln("<h1>producto: ",producto,"</h1>");
var div=a/b
document.writeln("<h1>division: ",div,"</h1>");
var mod=a%b
document.writeln("<h1>mod: ",mod,"</h1>");
if(suma>0)
{
    alert("suma positiva");
}
else
{
    alert("suma negativa");
}