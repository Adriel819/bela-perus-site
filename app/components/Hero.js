"use client";
import { useState, useEffect } from "react";

export default function Hero() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisivel(true), 100);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-stone-900 overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url('https://scontent-gru1-2.xx.fbcdn.net/v/t39.30808-6/305109117_162128649808954_7686390442254624070_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=FwS7Z9pKVCEQ7kNvwH4nZLk&_nc_oc=AdqykXDWr9g5VGkzhtMR9tSha8AHLdYOe0VutqyNQBXn54Cgx4fFQru24NapCM7U6j4&_nc_zt=23&_nc_ht=scontent-gru1-2.xx&_nc_gid=A7_hagGZ69tvEkkiUXX4Pg&_nc_ss=7a3a8&oh=00_Af07pxKyGfZXrit-erjXi5ruIMR7DXQhX2jXS2qWo_44ww&oe=69DC939F')",
        }}
      />

      <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${visivel ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="text-amber-400 uppercase tracking-widest text-sm mb-4">
          Restaurante Estilo Bufê
        </p>
        <h1 className="text-white text-6xl font-bold mb-6 leading-tight">
          Bela Perus
        </h1>
        <p className="text-stone-300 text-lg max-w-xl mx-auto mb-10">
          Bela Perus: sabores autênticos do Brasil e da América do Sul direto na sua mesa.
          Venha saborear o melhor da nossa culinária!
        </p>

        
        <a  href="#cardapio"
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm transition-colors duration-300"
        >
          Ver Cardápio
        </a>
      </div>
    </section>
  );
}