var arr = [
    {
        DP: "https://plus.unsplash.com/premium_photo-1669725687221-6fe12c2da6b1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://plus.unsplash.com/premium_photo-1666278379770-440439b08656?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://plus.unsplash.com/premium_photo-1669725687338-7a68f0d58227?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://images.unsplash.com/photo-1519664824562-b4bc73f9795a?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1543260775-945c562403b3?q=80&w=1928&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://plus.unsplash.com/premium_photo-1669725687137-75f7a1377720?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://images.unsplash.com/photo-1519664824562-b4bc73f9795a?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1604860428762-f55cea62b7a0?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://images.unsplash.com/photo-1551946581-f7a62cd2f00b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1486578077620-8a022ddd481f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        DP: "https://plus.unsplash.com/premium_photo-1669740462444-ba6e0c316b59?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story: "https://images.unsplash.com/photo-1614640514617-684c8b4c3403?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
]

// story system
var clutter = "";
arr.forEach(function (elem, idx) {
    clutter += `<div id="story">
    <img id="${idx}" src="${elem.DP}" alt="">
    </div>`
});
var storiyan = document.querySelector("#storiyan")
storiyan.innerHTML = clutter;

storiyan.addEventListener('click', function (dets) {
    document.querySelector("#open").style.display = 'block';
    document.querySelector("#open").style.backgroundImage = `url(${arr[dets.target.id].story})`;

    setTimeout(function () {
        document.querySelector("#open").style.display = 'none';

    }, 3000)
})

// like system
var post_img = document.querySelector("#post-img")
var heart = document.querySelector("#effect")
var like = document.querySelector("#like")

post_img.addEventListener('dblclick', function () {
    heart.style.transform = 'scale(1)';
    heart.style.opacity = 0.8;
    like.style.color = 'red';

    setTimeout(function () {
        heart.style.opacity = 0;
    }, 2000)

})

// light dark mode system

var box = document.querySelector("#box")
var universal = document.querySelector("*")
var btn = document.querySelector("#mode button")
var flag = 0;
btn.addEventListener('click', function () {
    if (flag == 0) {
        universal.style.color = 'white'
        box.style.backgroundColor = 'rgb(49, 49, 49)'
        btn.innerHTML = 'Light Mode'
        btn.style.color = 'black'
        btn.style.backgroundColor = 'white'
        flag = 1;
    }
    else{
        universal.style.color = 'black'
        box.style.backgroundColor = 'white'
        btn.innerHTML = 'Dark Mode'
        btn.style.color = 'white'
        btn.style.backgroundColor = 'rgb(100, 98, 98)'
        flag = 0;
    }
})