import { catsData } from './data.js';

const emotionRadios = document.getElementById("emotion_radio");
const getImage = document.getElementById('get_image')
const memeModal = document.getElementById('meme_modal')
const closeBtn = document.getElementById('close')
const gifsOnly = document.getElementById('gifs')
const cat_modal = document.getElementById('cat_modal')

// getImage.addEventListener('click', outPut)

closeBtn.addEventListener('click', function(){
    memeModal.style.display = 'none'
})
getImage.addEventListener("click", render);


// function render(){
//     
//     document.querySelector
// }

emotionRadios.addEventListener("change", function (e) {
  const radio = document.getElementsByClassName("radio");
  for (let radioss of radio) {
    radioss.classList.remove("highlight");
  }
  document.getElementById(e.target.id).parentElement.classList.add("highlight");
});


function render(){
    let catModal = getSingleCat();

    cat_modal.innerHTML = `
        <img class= 'catImage' src = "./images/${catModal.image}" alt="${catModal.alt}">
    `;

      memeModal.style.display = "flex";
}


function getSingleCat(){
    let cats = getMatchingCatsArray();
    //console.log(cats)
    
    if(cats.length === 1){
       return cats[0]
    }else{
        const randomValue = Math.floor(Math.random() * cats.length);
        return cats[randomValue];
    }
}



function getMatchingCatsArray(){
    if( document.querySelector('input[type="radio"]:checked')){
        const getValue = document.querySelector('input[type="radio"]:checked').value;
        const gifs = gifsOnly.checked
        
        // returning the whole catObject
        const matchingCatsArray = catsData.filter(function(cats){
            if(gifs){
              return cats.emotionTags.includes(getValue) && cats.isGif;
            }else{
              return cats.emotionTags.includes(getValue);
            }
        
        })
      return matchingCatsArray;
    }
     
}



function getEmotion(cats){
    let catss = []
    for(let cat of cats){
        for(let emotion of cat.emotionTags){
            if(!catss.includes(emotion)){
                catss.push(emotion);
            }
        }
    }
    return catss
}




function renderRadio(cats){
    let catt = getEmotion(cats);
    let screen = ``;
    for(let cate of catt){
       screen += `
        <div class = "radio">
            <label for = "${cate}">${cate}</label>
            <input type = "radio"type="radio"
            id="${cate}"
            value="${cate}"
            name="emotions">
        </div>
        `;
     
    }

    
    //  console.log(screen)
     emotionRadios.innerHTML = screen;


}
renderRadio(catsData)