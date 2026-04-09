export default function Location() {
  return (
    <section id="localizacao" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-amber-700 uppercase tracking-widest text-sm text-center mb-2">
          Onde Estamos
        </p>
        <h2 className="text-4xl font-bold text-stone-800 text-center mb-16">
          Localização
        </h2>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <div className="bg-stone-100 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-stone-800 mb-1">Endereço</h3>
              <p className="text-stone-500">
                R. Juvêncio de Araújo Figueiredo, 562
              </p>
              <p className="text-stone-500">Vila Perus, São Paulo - SP</p>
              <p className="text-stone-500">CEP: 05204-140</p>
            </div>
            <div className="bg-stone-100 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-stone-800 mb-1">
                Horário de Funcionamento
              </h3>
              <p className="text-stone-500">Segunda a Sábado: 10:30 às 17:00</p>
              <p className="text-stone-500">Domingo: Fechado.</p>
            </div>
            <a href="https://maps.app.goo.gl/dULGpr1A9xePjK6c6" target="_blank" rel="noopener noreferrer" className="bg-amber-600 hover:bg-amber-700 text-white text-center px-8 py-3 rounded-full uppercase tracking-widest text-sm transition-colors duration-300">
              Abrir no Google Maps
            </a>
          </div>
          <div className="flex-1 w-full rounded-2xl overflow-hidden shadow-lg h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3661.4988415684356!2d-46.75925452389203!3d-23.406340678906638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cefcae3143a92f%3A0x131c6de6fddf3df6!2sR.%20Juv%C3%AAncio%20de%20Ara%C3%BAjo%20Figueiredo%2C%20562%20-%20Vila%20Perus%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2005204-140!5e0!3m2!1spt-BR!2sbr!4v1775687625234!5m2!1spt-BR!2sbr"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}