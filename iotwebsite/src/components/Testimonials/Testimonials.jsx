import Slider from "react-slick";
import Testimonial_img1 from "../../assets/test-img1.webp";
import Testimonial_img3 from "../../assets/test-img3.webp";
import Testimonial_img4 from "../../assets/test-img4.webp";
import React from "react";

const testimonialData = [
    {
        id: 1,
        name: "Nishant Vidhu",
        text: " Reduces healthcare costs associated with fallrelated injuries, such as hospitalizations and long-term rehabilitation.",
        // img: "https://picsum.photos/101/101",
        img: Testimonial_img1,
    },
    {
        id: 1,
        name: "Abhinav Aryan",
        text: "Wearable sensors can developed with eco-friendly materials and energy-efficient technology to reduce electronic waste.",
        // img: "https://picsum.photos/102/102",
        img: Testimonial_img3,
    },
    {
        id: 1,
        name: "Vivek Yadav",
        text: "Enhances the independence and confidence of the elderly individuals and allowing them to move freely.",
        // img: "https://picsum.photos/103/103",
        img: Testimonial_img4,
    },
];

const Testimonial = () => {
    var settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        // slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
        responsive: [
            {
                breakpoint: 10000,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };
    return (
        <div className="bg-black">
            <div data-aos="fade-up" data-aos-duration="1000" className="py-10 bg-primary">
                <div className="container">
                    <div className="text-center mb-20 max-w-[600px] mx-auto">
                        <p className="text-md font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary2 to-secondary2">
                            What our customers say
                        </p>
                        <h1 className="text-3xl font-bold text-white">Testimonial</h1>
                        <p className="text-xs text-gray-400">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Perspiciatis delectus architecto error nesciunt,
                        </p>
                    </div>
                    <div
                        data-aos="zoom-in"
                        data-aos-duration="300"
                        className="grid grid-cols-1 max-w-[600px] mx-auto gap-6"
                    >
                        <Slider {...settings}>
                            {testimonialData.map((data) => {
                                return (
                                    <div className="my-6">
                                        <div
                                            key={data.id}
                                            className=" flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 bg-primary2/10 relative"
                                        >
                                            <div>
                                                <img
                                                    className="rounded-full w-20 h-20"
                                                    src={data.img}
                                                    alt=""
                                                />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div>
                                                    <p className="text-gray-500 text-sm">{data.text}</p>
                                                    <h1 className="text-xl font-bold text-black/80 dark:text-light">
                                                        {data.name}
                                                    </h1>
                                                </div>
                                            </div>

                                            <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                                                ,,
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </Slider>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;
