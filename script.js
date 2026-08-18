
//https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=484fe397e2a
//3f23cbc3348ae48d3dc8b

// https://api.themoviedb.org/3/search/movie?api_key=484fe397e2a
//3f23cbc3348ae48d3dc8b&query=love; 

const img_path="https://image.tmdb.org/t/p/w500";

const movieform=document.getElementById("myform");
console.log(movieform);
movieform.addEventListener("submit",function(e){
    e.preventDefault();
const movie=document.getElementById("inputmovie").value;
    console.log("iam the movie");
    fetchData(movie);
})


async function fetchData(movie){
    const response=await fetch(`https://api.themoviedb.org/3/search/movie?api_key=484fe397e2a3f23cbc3348ae48d3dc8b&query=${movie}`);
    const data=await response.json();
    console.log(data.results);
    frontend(data.results);
    
}

function frontend(movies){
    const displayresult=document.querySelector("#row1");
      movies.forEach((movie)=>{
        const{title,poster_path,vote_average,vote_count,overview,popularity,release_date}=movie;
        let movieEl =document.createElement("div");
        movieEl.setAttribute("class","movie");
        movieEl.innerHTML=`<div class="movie-info">
          <img src="${img_path+poster_path}" alt="${title}">
           <h3>Title:${title}</h3>
           <p class="description">${overview}</p>
            
            <p>POPULARITY:${popularity}</p>
             <p>VOTE COUNT:${vote_count}</p>
             <p>VOTE AVERAGE:${vote_average}</p>
             <p>DATE RELEASE:${release_date}</p>
           

        </div>`;
        displayresult.appendChild(movieEl);
      })
}
