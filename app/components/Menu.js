import MenuCard from "./MenuCard";

const itens = [
  {
    categoria: "🥩 Carnes Grelhadas e Salteadas",
    pratos: [
      { nome: "Bife Acebolado", descricao: "Bife grelhado com cebola caramelizada, arroz e feijão.", preco: "R$ 38,90" },
      { nome: "Bisteca Grelhada", descricao: "Bisteca suína grelhada com mandioca e vinagrete.", preco: "R$ 39,90" },
      { nome: "Lomo Saltado", descricao: "Tiras de filé salteadas com tomate, cebola e fritas.", preco: "R$ 52,90" },
      { nome: "Calabresa Acebolada", descricao: "Linguiça calabresa grelhada com arroz e feijão.", preco: "R$ 36,90" },
    ],
  },
  {
    categoria: "🍛 Pratos Encorpados e Ensopados",
    pratos: [
      { nome: "Picadinho de Carne", descricao: "Cubos de carne ao molho, arroz, feijão e farofa.", preco: "R$ 41,90" },
      { nome: "Seco de Res", descricao: "Carne bovina ensopada com coentro, cerveja e arroz.", preco: "R$ 49,90" },
      { nome: "Cazuela de Vacuno", descricao: "Caldo encorpado de carne com legumes e milho verde.", preco: "R$ 47,90" },
    ],
  },
  {
    categoria: "🫘 Feijões e Pratos Completos",
    pratos: [
      { nome: "Feijoada Completa", descricao: "Feijão preto, carnes variadas, farofa, couve e laranja.", preco: "R$ 49,90" },
      { nome: "Virado à Paulista", descricao: "Feijão virado, bisteca, ovo, linguiça e couve.", preco: "R$ 44,90" },
      { nome: "Bandeja Paisa", descricao: "Feijão, arroz, carne moída, ovo, abacate e toucinho.", preco: "R$ 54,90" },

    ],
  },
  {
    categoria: "🍤 Frutos do Mar",
    pratos: [
      { nome: "Bobó de Camarão", descricao: "Camarão em creme de mandioca com azeite de dendê.", preco: "R$ 59,90" },
      { nome: "Moqueca de Peixe", descricao: "Peixe cozido no leite de coco, dendê, tomate e coentro.", preco: "R$ 57,90" },
      { nome: "Ceviche Clássico", descricao: "Peixe marinado em limão, cebola roxa, coentro e pimenta.", preco: "R$ 52,90" },
    ],
  },
  {
    categoria: "🥣 Sopas e Caldos",
    pratos: [
      { nome: "Locro de Papa", descricao: "Sopa cremosa de batata com queijo e creme de leite.", preco: "R$ 38,90" },
      { nome: "Caldo de Mocotó", descricao: "Caldo gelatinoso de pé bovino com temperos e legumes.", preco: "R$ 34,90" },
      { nome: "Sopa Paraguaia", descricao: "Bolo salgado de fubá, queijo e cebola servido como acompanhamento.", preco: "R$ 29,90" },
    ],
  },
  {
    categoria: "🍖 Empanados e Fritos",
    pratos: [
      { nome: "Filé à Milanesa", descricao: "Filé empanado crocante com fritas e salada.", preco: "R$ 42,90" },
      { nome: "Frango à Milanesa", descricao: "Peito de frango empanado com purê de batata e salada.", preco: "R$ 38,90" },
      { nome: "Salteñas", descricao: "Pastéis assados recheados com carne, batata e azeitona.", preco: "R$ 32,90" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="cardapio" className="bg-stone-100 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-amber-700 uppercase tracking-widest text-sm text-center mb-2">
          Nossa Cozinha
        </p>
        <h2 className="text-4xl font-bold text-stone-800 text-center mb-16">
          Cardápio
        </h2>
        {itens.map((categoria) => (
          <div key={categoria.categoria} className="mb-14">
            <h3 className="text-2xl font-semibold text-stone-700 border-b border-amber-300 pb-2 mb-6">
              {categoria.categoria}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoria.pratos.map((prato) => (
                <MenuCard
                  key={prato.nome}
                  nome={prato.nome}
                  descricao={prato.descricao}
                  preco={prato.preco}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}