function filtrar(categoria) {
  const items = document.querySelectorAll('[data-categoria]');
  if (items.length === 0) {
    alert('Error: ningún producto tiene el atributo data-categoria en el HTML.');
    return;
  }
  items.forEach(item => {
    item.style.display = (categoria === 'todos' || item.dataset.categoria === categoria) ? 'block' : 'none';
  });
}