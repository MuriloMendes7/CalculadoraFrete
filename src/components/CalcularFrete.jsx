
const CalcularFrete = () => {
  return (
    <div className="bg-gray-200 flex justify-center items-center min-h-screen p-4">
        <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-md text-center">
            <h1 className="text-3xl font-bold text-blue-200">Calculadora de Frete</h1>
            <form className="space-y-6">

                <div className="space-y-2 text-left">
                    <label htmlFor="distancia" className="block text-gray-100 font-bold">
                        Distância(Km)
                    </label>
                    <input
                        type="number"
                        id="distancia"
                        min="0"
                        required
                        className="w-full px-4 py-3 border bg-amber-50 border-blue-500 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="space-y-2 text-left">
                    <label htmlFor="transporte" className="block text-gray-100 font-bold">
                        Transporte
                    </label>
                    <select
                        id="transport"
                        className="w-full px-4 py-3 border bg-amber-50 border-blue-500 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option>Carro</option>
                        <option>Bicicleta</option>
                        <option>Drone</option>
                    </select>
                    <button className="w-full py-3 bg-blue-700 rounded-2xl text-3xl hover:bg-amber-200 transition-colors duration-300">
                        Calcular
                    </button>
                </div>

            </form>
             <div className="mt-6 p-4 bg-cyan-100 border border-blue-600 rounded-2xl">
                <h2 className="text-2xl font-bold text-blue-1900 round">Valor do frete: R$</h2>
             </div>
            <h6 className="text-amber-50 ">&copy; 2025 - Todos os direitos reservados.</h6>
        </div>
        
    </div>
  )
}

export default CalcularFrete