const hamburMenu = document.getElementById('hamburger-menu');
const hamMenu = document.getElementById('ham-menu');
const logoSearch = document.getElementById('logo-menu');
const recomendedText = document.getElementById('recomend-text')
const shopBtn = document.getElementById('shop-button');

shopBtn.addEventListener('click',()=>{
    alert('به زودی')
})

hamMenu.addEventListener('click',function(){
    if(hamburMenu.style.display === 'none' || hamburMenu.style.display === ''){
        hamburMenu.style.display = 'block';
        logoSearch.style.display = 'none';
        recomendedText.style.display = 'none';
    }else{
        hamburMenu.style.display = 'none';
        logoSearch.style.display ='block';
        recomendedText.style.display = 'block';
    }
})


