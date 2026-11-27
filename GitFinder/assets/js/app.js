/**
 * @license GAIETA
 * @author codewithsadee <pedrogaieta123@gmail>
 * @copyright PEDRO-GAIETA 2025
 */



'use strict';
import { fetchData } from "./api.js";
import { numberTokilo } from "./module.js";
/**
 * @param {NodeList} $elements  NodeList
 * @param {String} eventType String
 * @param {Function} callback  Function
 */
const addEventOnElements = function ($elements, eventType, callback) {
  for (const $item of $elements) {

    $item.addEventListener(eventType, callback);
  }
}

const /*NodeElement*/ $header = document.querySelector("[data-header]");

window.addEventListener('scroll', function () {
  $header.classList[window.scrollY > 50 ? 'add' : 'remove']('active');
});

/**Pesquisar por nome*/

const /**search pesquisa */ $searchTogller = document.querySelector("[data-search-toggler]");

const /**search pesquisa */ $searchField = document.querySelector("[data-search-field]");

let /**booliano */ isExpand = false;

$searchTogller.addEventListener("click", function () {
  $header.classList.toggle("search-active");
  isExpand = isExpand ? false : true;
  this.setAttribute("arial-expadend", isExpand);
  $searchField.focus();
});

/**
 * Tab navigation
 */
const $tabBtns = document.querySelectorAll("[data-tab-btn]");
const $tabPanels = document.querySelectorAll("[data-tab-panel]"); // Corrigido o nome de 'tabpainels' para 'tabPanels'


let $lisactiveTabBtn = $tabBtns[0];
let $lisactiveTabPanel = $tabPanels[0];

// Certifique-se de que a função addEventOnElements está implementada no seu projeto, 
// ou use o padrão .forEach como no exemplo abaixo:
$tabBtns.forEach(button => {
  button.addEventListener("click", function () {
    // 1. Desativar o botão anterior e esconder o painel anterior
    $lisactiveTabBtn.setAttribute("aria-selected", "false");
    $lisactiveTabBtn.setAttribute("tabindex", "-1");
    $lisactiveTabPanel.setAttribute("hidden", "");

    // 2. Ativar o botão atual
    this.setAttribute("aria-selected", "true");
    this.setAttribute("tabindex", "0");

    // 3. Encontrar e mostrar o painel atual (Usando lowercase para prevenir erros)
    const targetId = this.getAttribute('aria-controls').toLowerCase();
    const $currentPanel = document.querySelector(`#${targetId}`);

    if ($currentPanel) {
      $currentPanel.removeAttribute("hidden");
      // 4. Atualizar as variáveis de controlo ativo
      $lisactiveTabBtn = this;
      $lisactiveTabPanel = $currentPanel;
    }
  });
});

/**
 * Executando api do github
 */

const $saerchBtn = document.querySelector('[data-search-submit]');
let $apiUrl = "https://api.github.com/users/guel-almeida";
let repoUrl, followerUrl, followingUrl = "";

const $saerchUser = function () {
  if (!$searchField.value) return;

  $apiUrl = `https://api.github.com/users/${$searchField.value}`;
  updateprofile($apiUrl);

};

$saerchBtn.addEventListener("click", $saerchUser);

$searchField.addEventListener("keydown", e => {
  if (e.key == "Enter") $saerchUser();

});

/**
 * Uploud da img no github
 */
const $profilecard = document.querySelector("[data-profile-card]");
const $ropePainel = document.querySelector("[data-repo-panel]");
const $error = document.querySelector("[data-error]");

window.updateprofile = function ($profaleUrl) {
  $error.style.display = "none";
  document.body.style.overflowY = "visible";

  $profilecard.innerHTML = `
  <div class="profile-skelection">
  <div class="skelection avatar-skelection"></div>
  <div class="skelection title-skelection"></div>
  <div class="skelection text-skelection text-1"></div>
  <div class="skelection text-skelection text-2"></div>
  <div class="skelection text-skelection text-3"></div>
  </div>`;

  $tabBtns[0].click();

  $ropePainel.innerHTML = `
     <div class="card pero-skeleton">

      <div class="card-body">
      <div class="skelection title-skelection"></div>
      <div class="skelection text-skelection text-1"></div>
      <div class="skelection text-skelection text-2"></div>
      <div class="skelection text-skelection text-3"></div>
      </div>

      <div class="card-footer">
      <div class="skelection text-skelection text-1"></div>
      <div class="skelection text-skelection text-1"></div>
      <div class="skelection text-skelection text-1"></div>
      </div>

      </div>
  `.repeat(6);
  fetchData($profaleUrl, $data => {

    const {
      login,
      type,
      avatar_url,
      name,
      bio,
      html_url: githubpage,
      location,
      company,
      blog: website,
      twitter_username,
      public_repos,
      followers,
      following,
      followers_url,
      following_url,
      repos_url
    } = $data;
    console.log("LOGIN:", login);
    console.log("NAME:", name);
    console.log("BIO:", bio);
    repoUrl = repos_url;
    followerUrl = followers_url;
    followingUrl = following_url.replace("{/other_user}", "");


    $profilecard.innerHTML = `
    <figure class="avatar-circle img-holder"
    style="--width:280; --height:280;">
    <img
        src="${avatar_url}"
        alt="${login}"
        class="img-cover"
        width="280"
        height="280"
    >
</figure>

    ${name ? `<h1 class="title-2">${name}</h1>` : ""}

    ${bio ? `<p class="bio">${bio}</p>` : ""}

    <p class="username text-primary">${login}</p>

                <a href="${githubpage}" target="_blank" class="btn btn-secudary">
                    <span class="material-symbols-rounded">open_in_new</span>

                    <span class="span">
                        See on Github
                    </span>
                </a>

                <ul class="profile-meta">
                ${location ?
        `<li class="meta-item">
                        <span class="material-symbols-rounded"
                        aria-hidden="true">location_on</span>

                        <span class="meta-text">
                            ${location}
                        </span>
                    </li>` : ""
      }
                    
                ${company ?
        `
                  <li class="meta-item">
                        <span class="material-symbols-rounded"
                        aria-hidden="true">apartment</span>

                        <span class="meta-text">
                            ${company}
                        </span>
                    </li>
                  `: ""
      }
                      
                ${website ?
        `
                   <li class="meta-item">
                        <span class="material-symbols-rounded"
                        aria-hidden="true">captive_portal</span>

                        <a href="${website}" target="_blank" class="meta-text">
                            ${website.replace("https://", "")}
                        </a>
                    </li>`: ""
      }

                ${twitter_username ?
        `
                  <li class="meta-item">
                        <span class="icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path d="M19.9441 7.92638C19.9568 8.10403 19.9568 8.28173 19.9568 8.45938C19.9568 13.8781 15.8325 20.1218 8.29441 20.1218C5.97207 20.1218 3.81473 19.4492 2 18.2817C2.32996 18.3198 2.64719 18.3325 2.98984 18.3325C4.90605 18.3325 6.67004 17.6853 8.07867 16.5812C6.27664 16.5431 4.76648 15.3629 4.24617 13.7386C4.5 13.7766 4.75379 13.802 5.02031 13.802C5.38832 13.802 5.75637 13.7512 6.09898 13.6624C4.22082 13.2817 2.81215 11.632 2.81215 9.63958V9.58884C3.35781 9.89341 3.99238 10.0838 4.66492 10.1091C3.56086 9.37306 2.83754 8.11673 2.83754 6.6954C2.83754 5.93399 3.04055 5.23603 3.3959 4.62688C5.41367 7.11419 8.44668 8.73853 11.8477 8.91622C11.7842 8.61165 11.7461 8.29442 11.7461 7.97716C11.7461 5.71825 13.5736 3.87817 15.8451 3.87817C17.0253 3.87817 18.0913 4.3731 18.84 5.17259C19.7664 4.99493 20.6547 4.65228 21.4416 4.18274C21.137 5.13454 20.4898 5.93403 19.6395 6.44161C20.4644 6.35282 21.2639 6.12435 21.9999 5.80712C21.4416 6.61927 20.7436 7.34259 19.9441 7.92638Z" fill="var(--on-background)"></path>
                          </svg>
                        </span>

                        <a href="https://twitter.com/${twitter_username}" target="_blank" class="meta-text">
                           @${twitter_username}
                        </a>
                    </li>
                  `: ""
      }
                    
                </ul>

                <ul class="profile-stats">
                    <li class="stats-item">
                        <span class="body">${public_repos}</span>Repos
                    </li>

                    <li class="stats-item">
                        <span class="body">${numberTokilo(followers)}</span>Followers
                    </li>

                      <li class="stats-item">
                        <span class="body">${numberTokilo(following)}</span>Following
                    </li>
                </ul>

                <div class="footer">
                    <p class="copyright">&copy; 2025 Pedro-Gaieta</p>
                </div>
                
    `;

    updateropitory();
  }, () => {
    $error.style.display = "grid";
    document.body.style.overflowY = "hidden";
    $error.innerHTML = `
         <p class="title-1">Oops! :(</p>
          <p class="text">There is no account with this username yet.</p>
        <p>Erro de repositorio</p>

    `;
  });
}

updateprofile($apiUrl);

/**
 * repository do User
 */
let forkdRepos = [];

const updateropitory = function () {
  fetchData(`${repoUrl}?sort=created&per_page=12`, function (data) {
    $ropePainel.innerHTML = `<h2 class="sr-only">Repositories</h2>`;
    forkdRepos = data.filter($item => /*booliano*/ $item.forkdRepos);

    const repositore = data.filter($i => !$i.forkdRepos);
    if (repositore.length) {
      for (const repo of repositore) {
        const {
          name,
          html_url,
          description,
          private: isPrivate,
          language,
          stargazers_count: start_count,
          forks_count,

        } = repo;

        const $repoCard = document.createElement("article");
        $repoCard.classList.add("card", "pero-card");

        $repoCard.innerHTML = `
         <div class="card-body">
                            <a href="${html_url}" class="card-title" target="_blank">
                                <h3 class="title-3">${name}</h3>
                            </a>
                                
                            ${description ? `<p class="card-text">${description}</p>` : ""}

                            <span class="badge">${isPrivate ? "Private" : "Public"}</span>
                        </div>
                        
                        <div class="card-footer">
                        ${language ? `<div class="meta-item">    
                            <span class="material-symbols-rounded">code_blocks</span>
                            <span class="span">${language}</span>
                            </div>
                          `: ""}
                               
                            
                            <div class="meta-item">    
                            <span class="material-symbols-rounded">star_rate</span>
                            <span class="span">${numberTokilo(start_count)}</span>
                            </div>   


                            <div class="meta-item">    
                            <span class="material-symbols-rounded">family_history</span>
                            <span class="span">${numberTokilo(forks_count)}</span>
                            </div>   
                        </div>
        `;
        $ropePainel.appendChild($repoCard);
      }
    } else {
      $ropePainel.innerHTML = `
                       <div class="error-content">
                            <p class="title-1">error! :(</p>
                            <p class="text">
                                Doesn't have any forked repositories yet.
                            </p>
                    </div>
        `;
    }
  });

}
/**
   * Forks response
   */
const $followerTabBtn = document.querySelector("[data-follower-tab-btn]");
const $followerPanel = document.querySelector("[data-follower-panel]");

const updateFollewer = function () {

  $followerPanel.innerHTML = `
    <div class="card follower-skeleton">
      <div class="skelection avatar-skelection"></div>
      <div class="skelection title-skelection"></div>
    </div>
  `.repeat(12);

  fetchData(followerUrl, function (data) {

    $followerPanel.innerHTML = `
      <h2 class="sr-only">Followers</h2>
    `;

    if (data.length) {

      for (const item of data) {

        const {
          login,
          avatar_url,
          url
        } = item;

        const $followerCard = document.createElement("article");

        $followerCard.classList.add(
          "card",
          "follower-card"
        );

        $followerCard.innerHTML = `
          <figure class="avatar-circle img-holder">
            <img
              src="${avatar_url}&s=64"
              alt="${login}"
              class="img-cover"
              width="56"
              height="56"
              loading="lazy"
            >
          </figure>

          <h3 class="card-title">${login}</h3>

          <button
            class="icon-btn"
            aria-label="Go to ${login}"
          >
            <span
              class="material-symbols-rounded"
              aria-hidden="true"
            >
              link
            </span>
          </button>
        `;

        // Abrir o perfil do follower
        $followerCard.addEventListener("click", () => {
          updateprofile(url);
        });

        $followerPanel.appendChild($followerCard);
      }

    } else {

      $followerPanel.innerHTML = `
        <div class="error-content">
          <p class="title-1">Oops! :(</p>
          <p class="text">
            Doesn't have any followers yet.
          </p>
        </div>
      `;
    }

  }, function (error) {

    console.error("Erro ao carregar followers:", error);

  });
};

$followerTabBtn.addEventListener("click", updateFollewer);



/**
 * forkns respoinse
 */

const $forkedTabBtn = document.querySelector("[data-forked-tab-btn]");
const $forkedPanel = document.querySelector("[data-forked-panel]");

const upadateForked = function(){
  $forkedPanel.innerHTML = `<h2 class="sr-only">Forked</h2>`;

   if(forkdRepos.length) {
      for (const repo of forkdRepos) {
        const {
          name,
          html_url,
          description,
          private: isPrivate,
          language,
          stargazers_count: start_count,
          forks_count,

        } = repo;

        const $forkedCard = document.createElement("article");
        $forkedCard.classList.add("card", "pero-card");

        $forkedCard.innerHTML = `
         <div class="card-body">
                            <a href="${html_url}" class="card-title" target="_blank">
                                <h3 class="title-3">${name}</h3>
                            </a>
                                
                            ${description ? `<p class="card-text">${description}</p>` : ""}

                            <span class="badge">${isPrivate ? "Private" : "Public"}</span>
                        </div>
                        
                        <div class="card-footer">
                        ${language ? `<div class="meta-item">    
                            <span class="material-symbols-rounded">code_blocks</span>
                            <span class="span">${language}</span>
                            </div>
                          `: ""}
                               
                            
                            <div class="meta-item">    
                            <span class="material-symbols-rounded">star_rate</span>
                            <span class="span">${numberTokilo(start_count)}</span>
                            </div>   


                            <div class="meta-item">    
                            <span class="material-symbols-rounded">family_history</span>
                            <span class="span">${numberTokilo(forks_count)}</span>
                            </div>   
                        </div>
        `;
        $forkedPanel.appendChild($forkedCard);
      }
    } else {
      $forkedPanel.innerHTML = `
      <div class="error-content">
        <p class="title-1">error! :(</p>
        <p class="text">
        Doesn't have any forked repositories yet.
        </p>
      </div>
        `;
    }
}
$forkedTabBtn.addEventListener("click", upadateForked);
/**
 * Os suas conexão
 */
const $followingTabBtn = document.querySelector("[data-following-tab-btn]");

const $followingPanel = document.querySelector("[data-following-panel]");

const updateFollowirg = function(){
 $followingPanel.innerHTML = `
    <div class="card follower-skeleton">
      <div class="skelection avatar-skelection"></div>
      <div class="skelection title-skelection"></div>
    </div>
  `.repeat(12);

   fetchData(followerUrl, function (data) {

    $followingPanel.innerHTML = `<h2 class="sr-only">Followers</h2>
    `;

    if (data.length) {

      for (const item of data) {

        const {
          login,
          avatar_url,
          url
        } = item;

        const $followingCard = document.createElement("article");

        $followingCard.classList.add(
          "card",
          "follower-card"
        );

        $followingCard.innerHTML = `
          <figure class="avatar-circle img-holder">
            <img
              src="${avatar_url}&s=64"
              alt="${login}"
              class="img-cover"
              width="56"
              height="56"
              loading="lazy"
            >
          </figure>

          <h3 class="card-title">${login}</h3>

          <button
            class="icon-btn"
            aria-label="Go to ${login}"
          >
            <span
              class="material-symbols-rounded"
              aria-hidden="true"
            >
              link
            </span>
          </button>
        `;

        // Abrir o perfil do follower
        $followingCard.addEventListener("click", () => {
          updateprofile(url);
        });

        $followingPanel.appendChild($followingCard);
      }

    } else {

      $followingPanel.innerHTML = `
      <div class="error-content">
      <p class="title-1">Oops! :(</p>
      <p class="text">Doesn't have any forked follwing yet.</p>
      </div>
      `;
    }

  }, function (error) {

    console.error("Erro ao carregar followers:", error);

  });
}

$followingTabBtn.addEventListener("click", updateFollowirg);