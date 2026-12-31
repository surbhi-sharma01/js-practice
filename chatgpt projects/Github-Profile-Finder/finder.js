
document.querySelector('.profile').style.display = 'none';




document.querySelector('.searchBtn').addEventListener('click', (e)=>{

    
    let username = document.querySelector('#searchInput').value;

    fetch(`https://api.github.com/users/${username}`)
    .then((response)=>{

        if(response.ok)
         return response.json();
        else
            throw new Error('username not found');

    })
    .then((rs)=>{
        console.log(rs);
        displayProfile(rs);
    })
    .catch((err)=>{
        console.log(err);

        document.querySelector('.profile').innerHTML = `<h3>${err.message}</h3>`
    })

})


function displayProfile(rs){
        document.querySelector('#git-photo').src = rs.avatar_url;
        document.querySelector('#name').textContent = rs.name || "Name is not available";
        document.querySelector('#username').textContent = "@" + rs.login || "username not available";

        let date = new Date(rs.created_at);
        let formattedDate = date.toLocaleDateString('en-IN',{
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })

        document.querySelector('#date').textContent = `joined ${formattedDate} `  || "username not available";

        document.querySelector('#bio').textContent = rs.bio || "bio not available";
        
        document.querySelector('#followers').textContent = rs.followers ?? "followers not available";
        document.querySelector('#following').textContent = rs.following ?? "following not available";
        document.querySelector('#repos').textContent = rs.public_repos ?? "repos not available";

        document.querySelector('.location').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${rs.location || "not available"}`;
        document.querySelector('.twitter').innerHTML = `<i class="fa-brands fa-x-twitter"></i> ${rs.twitter_username || "not available"}`;
        document.querySelector('.gitBlog').innerHTML = `<i class="fa-solid fa-link"></i> <a href="${rs.blog || "#"}">${rs.blog || "not available"}</a>`;
        document.querySelector('.github').innerHTML = `<i class="fa-brands fa-github"></i> <a href="${rs.html_url}">Github</a>`;

        document.querySelector('.profile').style.display = 'grid';
}
