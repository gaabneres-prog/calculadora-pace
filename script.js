function calcularPace() {
  const h = parseInt(document.getElementById("horas").value) || 0;
  const m = parseInt(document.getElementById("minutos").value) || 0;
  const s = parseInt(document.getElementById("segundos").value) || 0;
  const d = parseFloat(document.getElementById("distancia1").value);
  if(!d || d<=0) return mostrarResultado("resultadoPace", "Insira uma distância válida.");
  const totalS = h*3600 + m*60 + s;
  if(totalS<=0) return mostrarResultado("resultadoPace", "Insira um tempo válido.");
  const paceS = totalS/d;
  const paceMin = Math.floor(paceS/60);
  const paceSec = Math.round(paceS%60);
  mostrarResultado("resultadoPace", `Pace médio: ${paceMin}:${String(paceSec).padStart(2,'0')} min/km`);
}

function calcularTempo() {
  const pM = parseInt(document.getElementById("paceMin").value) || 0;
  const pS = parseInt(document.getElementById("paceSec").value) || 0;
  const d = parseFloat(document.getElementById("distancia2").value);
  if(!d || d<=0) return mostrarResultado("resultadoTempo", "Insira uma distância válida.");
  const totalS = (pM*60 + pS)*d;
  const h = Math.floor(totalS/3600);
  const m = Math.floor((totalS%3600)/60);
  const s = Math.round(totalS%60);
  mostrarResultado("resultadoTempo", `Tempo total: ${h}h ${m}m ${s}s`);
}

function mostrarResultado(id,msg){ 
  document.getElementById(id).innerText=msg; 
}

