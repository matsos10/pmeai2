export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Bem-vindo ao PME AI - A sua plataforma de assistentes inteligentes.
      </p>

      {/* Stats cards placeholder */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Chamadas</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Leads Gerados</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Taxa de Conversão</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">--%</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Campanhas Ativas</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
        </div>
      </div>
    </div>
  );
}
