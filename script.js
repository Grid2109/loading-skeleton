import { users} from "./users.js"

const loadBtn =  document.querySelector(".load-btn")
const cardsContainer = document.querySelector(".cards-container")


function createUser(user) {
    return `
     <div class="card">
       <img class="avatar" src="${user.avatar}" alt="Avatar de ${user.name}">
       <div class="content">
         <h3>${user.name}</h3>
         <p>${user.bio}</p>
       </div>
     
     </div>
    
    `
}

function loadSkeleton() {
    return `
     <div class="card">
      <div class="skeleton skeleton-avatar"></div>
        <div class="skeleton-content">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text short"></div>
        </div>
     
      </div>
    
    `
}


function loadData() {
    loadBtn.textContent = "Carregando..."
    loadBtn.disabled = true
    cardsContainer.innerHTML = users.map(loadSkeleton).join('')

    setTimeout(() => {
        loadBtn.disabled = false
        
       loadBtn.textContent = "Recarregar"
        cardsContainer.innerHTML = users.map(createUser).join('')
    }, 2000)
}

loadBtn.addEventListener("click", loadData)
