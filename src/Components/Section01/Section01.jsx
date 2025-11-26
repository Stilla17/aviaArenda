import React from "react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";

import Img from "./../../assets/phenom100_flight 1 (1).png";
import Icon from "./../../assets/embraer 1 (1).png";

const Section01 = () => {
    const responsiveOptions = [
        {
            "img": Img,
            "name": "Embraer Phenom 100EV",
            "length": 2050,
            "places": 6,
            "type": "Лёгкий",
            "id": "1"
        },
        {
            "img": Img,
            "name": "Cessna Citation M2",
            "length": 1550,
            "places": 7,
            "type": "Лёгкий",
            "id": "2"
        },
        {
            "img": Img,
            "name": "HondaJet Elite II",
            "length": 2660,
            "places": 6,
            "type": "Лёгкий",
            "id": "3"
        },
        {
            "img": Img,
            "name": "Pilatus PC-24",
            "length": 2000,
            "places": 10,
            "type": "Средний",
            "id": "4"
        },
        {
            "img": Img,
            "name": "Gulfstream G280",
            "length": 3600,
            "places": 10,
            "type": "Тяжёлые",
            "id": "5"
        },
        {
            "img": Img,
            "name": "Bombardier Challenger 350",
            "length": 3200,
            "places": 9,
            "type": "Тяжёлые",
            "id": "6"
        },
        {
            "img": Img,
            "name": "Dassault Falcon 2000LXS",
            "length": 4000,
            "places": 10,
            "type": "Тяжёлые",
            "id": "7"
        },
        {
            "img": Img,
            "name": "Cessna Citation XLS+",
            "length": 2100,
            "places": 8,
            "type": "Средний",
            "id": "8"
        },
        {
            "img": Img,
            "name": "Learjet 75 Liberty",
            "length": 2300,
            "places": 8,
            "type": "Лёгкий",
            "id": "9"
        },
        {
            "img": Img,
            "name": "Gulfstream G650",
            "length": 7000,
            "places": 18,
            "type": "Тяжёлые",
            "id": "10"
        }
    ]


    

    return (
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center text-white text-3xl mb-6">
                <h1>Бизнес джеты</h1>
            </div>
            <Swiper
                slidesPerView={3}
                spaceBetween={30}
                loop={true}
                pagination={{ clickable: true }}
                navigation={true}
                modules={[Navigation, Pagination]}
                className="mySwiper"
            >
                {
                    responsiveOptions.map((product) => (
                        <SwiperSlide key={product.id}>
                            <div className="bg-[#0A1C35] rounded-xl overflow-hidden shadow-lg border border-[#1B2C45] flex flex-col">
                                <div className="w-full h-52 overflow-hidden">
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="p-5 text-white">
                                    <h2 className="text-lg font-semibold flex items-center justify-between">
                                        <span>{product.name}</span>
                                        <img src={Icon} alt="logo"/>
                                    </h2>

                                    <div className="mt-4 space-y-2 text-sm text-gray-300">
                                        <p className="flex justify-between">
                                            <span>Дальность полёта:</span>
                                            <span className="text-white">{product.length} км</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Количество мест:</span>
                                            <span className="text-white">{product.places} мест</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Тип:</span>
                                            <span className="text-white">{product.type}</span>
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between mt-6">
                                        <button className="bg-[#C5A974] text-black font-semibold px-5 py-2 rounded-xl hover:bg-[#d9c08a] transition">
                                            Арендовать
                                        </button>
                                        <button className="text-[#C5A974] hover:text-[#e5c789] font-medium">
                                            + Подробнее
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>

        </div>
    );
};

export default Section01;
