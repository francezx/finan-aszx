export default function FinanceDashboard() {
  const cards = [
    {
      title: 'Saldo Atual',
      value: 'R$ 4.850,00',
      icon: '💰',
    },
    {
      title: 'Receitas',
      value: 'R$ 7.200,00',
      icon: '📈',
    },
    {
      title: 'Despesas',
      value: 'R$ 2.350,00',
      icon: '📉',
    },
    {
      title: 'Economia',
      value: 'R$ 1.120,00',
      icon: '🏦',
    },
  ];

  const transactions = [
    {
      name: 'Salário',
      type: 'Entrada',
      value: '+ R$ 5.000,00',
    },
    {
      name: 'Mercado',
      type: 'Saída',
      value: '- R$ 320,00',
    },
    {
      name: 'Internet',
      type: 'Saída',
      value: '- R$ 120,00',
    },
    {
      name: 'Freelance',
      type: 'Entrada',
      value: '+ R$ 800,00',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold">Painel Financeiro</h1>
            <p className="text-zinc-400 mt-2">
              Controle suas finanças de forma simples.
            </p>
          </div>

          <button className="bg-emerald-500 hover:bg-emerald-400 transition px-5 py-3 rounded-2xl font-semibold shadow-lg">
            + Nova Transação
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl hover:scale-[1.02] transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{card.icon}</span>
                <span className="text-zinc-500 text-sm">Resumo</span>
              </div>

              <h2 className="text-zinc-400 text-sm mb-1">{card.title}</h2>
              <p className="text-3xl font-bold">{card.value}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Últimas Transações</h2>

              <input
                type="text"
                placeholder="Pesquisar..."
                className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-4">
              {transactions.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-zinc-800 rounded-2xl p-4"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-zinc-400 text-sm">{item.type}</p>
                  </div>

                  <span
                    className={`font-bold text-lg ${
                      item.type === 'Entrada'
                        ? 'text-emerald-400'
                        : 'text-red-400'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Metas</h2>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Notebook Novo</span>
                  <span>70%</span>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[70%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Reserva de Emergência</span>
                  <span>45%</span>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                  <div className="bg-blue-500 h-full w-[45%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Viagem</span>
                  <span>20%</span>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                  <div className="bg-purple-500 h-full w-[20%]"></div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-zinc-800 rounded-2xl p-5 border border-zinc-700">
              <h3 className="text-lg font-semibold mb-2">Dica</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Tente guardar pelo menos 20% da sua renda mensal para criar uma boa reserva financeira.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
