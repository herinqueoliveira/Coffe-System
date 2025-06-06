function resumirPedido() {
    const base = document.getElementById("base").value;
    const tamanho = document.getElementById("tamanho").value;
    const temperatura = document.getElementById("temperatura").value;
    const acucar = document.getElementById("acucar").value;
    const extras = [];

    document.querySelectorAll('.extras input[type="checkbox"]:checked').forEach(cb => extras.push(cb.value));

    alert(`Seu pedido está correto?\n
    Base: ${base}\n
    Tamanho: ${tamanho}\n
    Temperatura: ${temperatura}\n
    Açúcar: ${acucar}\n
    Extras: ${extras.join(", ") || "Nenhum"}
    `);
  }