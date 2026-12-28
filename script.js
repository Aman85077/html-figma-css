AOS.init();
$(".menu").click(function () { 
    // console.log("hii");
    $("a.menu span").toggleClass("fa-bars fa-times");
    $("header nav").toggleClass("box");
    
});
$(".msec").slick({
    slidesToShow: 2,
    arrows: true,
    autoplay:true,
    autoplaySpeed: 3000,
    prevArrow: $(".prev"),
    nextArrow: $(".next"),
    responsive: [
        {
            breakpoint: 576,
            settings: {
                slidesToShow: 1
            }
        }
    ]
});