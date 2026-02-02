
let  banner_img = document.getElementById('banner_img');

function change() {
    banner_img.style.backgroundImage = "url('img/banner1.jpg')";
}

function change1() {
    banner_img.style.backgroundImage = "url('img/banner2.jpg')";
}

function change2() {
    banner_img.style.backgroundImage = "url('img/banner3.jpg')";
}

const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

let carts = document.getElementById('carts');

function alldata(arr) {
    carts.innerHTML = "";
    arr.map(item => {
        carts.innerHTML += `
        <div class="cart">
            <img src="${item.image}" alt="${item.title}">
            <div class="px-6">
                <h2>${item.title}</h2> 
                <p>${item.description}</p>
            </div>
        </div>`;
    });
}

alldata(roomData);


let images = document.getElementById('images');

class ImageGallery {
    constructor(sekil) {
        this.sekil = sekil;
    }
}


let arr = [
    new ImageGallery("https://themewagon.github.io/keto/images/gallery1.jpg"),
    new ImageGallery("https://themewagon.github.io/keto/images/gallery2.jpg"),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery3.jpg'),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery4.jpg'),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery5.jpg'),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery6.jpg'),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery7.jpg'),
    new ImageGallery('https://themewagon.github.io/keto/images/gallery8.jpg'),

]

function allImages(heri) {
    images.innerHTML = "";
    heri.map(item => {
        images.innerHTML += `
        <img src="${item.sekil}" alt="Gallery Image">
        `
    })
}


allImages(arr)

let cartis = document.getElementById('cartis');

function allBlogs(blog) {
    cartis.innerHTML = "";
    blog.map(item => {
        cartis.innerHTML += `
            <div class="catr">
                <img src="${item.image}" alt="">
                    <div class="src_content">
                        <h2>${item.category}</h2>
                        <h4>${item.title}</h4>
                        <p>${item.description}</p>
                    </div>
            </div>
        `
    })
}

allBlogs(blogData);