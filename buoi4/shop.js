var man = [
    {
        id: 1,
        name: "The cosmo (Đen) Quần short kaki",
        code: "TC1025011BA",
        price: "250.000",
        image: "image1.png"
    },
    {
        id: 2,
        name: "Quần baggy đen sang trọng QQ",
        code: "TC1025011BA",
        price: "398.000",
        image: "image2.png"
    },
    {
        id: 3,
        name: "The cosmo (Đen) Quần short kaki",
        code: "TC1025011BA",
        price: "300.000",
        image: "image3.png"
    },
    {
        id: 4, // Đã sửa từ 1 thành 4
        name: "Quần baggy đen sang trọng QQ",
        code: "TC1025011BA",
        price: "300.000",
        image: "image4.png"
    }
];

var women = [
    {
        id: 1,
        name: "Váy Fashion",
        code: "TC1025011BA",
        price: "250.000",
        image: "image5.png"
    },
    {
        id: 2,
        name: "Áo thun phối váy ngắn ",
        code: "TC1025011BA",
        price: "398.000",
        image: "image6.png"
    },
    {
        id: 3,
        name: "Áo khoác",
        code: "TC1025011BA",
        price: "300.000",
        image: "image7.png"
    },
    {
        id: 4,
        name: "Áo thun",
        code: "TC1025011BA",
        price: "300.000",
        image: "image8.png"
    }
];

function listProducts() {
    // Sửa điều kiện thành i < man.length
    for (let i = 0; i < man.length; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + man[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-text">' + man[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("men").innerHTML += demo;
    }

    // Sửa woment thành women
    for (let i = 0; i < women.length; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + women[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + women[i].name + '</h5>';
        demo += '<p class="card-text">' + women[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("women").innerHTML += demo;
    }
}

function oder() {
    alert("thank you your order ");
}