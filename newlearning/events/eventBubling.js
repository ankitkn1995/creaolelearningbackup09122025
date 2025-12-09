document.getElementById("dropdown").addEventListener('click',()=>{
    console.log("drop down clicked");
    document.querySelector(".dropdown-menu").style.display = 'block'
})
document.getElementById('menu-item').addEventListener('click', (e) => {
    console.log('Specific menu item clicked'); 
    e.stopPropagation();
    alert('Item 1 clicked!');
  })
document.addEventListener('click',(e)=>{
    if(!e.target.closest('.dropdown')){
        console.log("click outside the dropdown")

    document.querySelector(".dropdown-menu").style.display = 'none'
    }
})